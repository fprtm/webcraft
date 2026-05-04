import { z } from 'zod';
import { saveLead } from '@webcraft/db';
import { sendLeadEmail } from '@webcraft/integrations/email';
import { fonnteSend } from '@webcraft/integrations/whatsapp';
import { site } from '../../../content/site.config';
import { normalizeIndonesianPhone, sanitizeBody, sanitizeShort } from '../../../lib/sanitize';
import { getClientIp, rateLimit } from '../../../lib/rate-limit';

export const runtime = 'nodejs';

const ContactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(40).optional().or(z.literal('')),
  message: z.string().trim().min(10).max(4000),
  /** Honeypot field — bots fill it, humans never see it. */
  website: z.string().max(0).optional(),
  /** UTM/tracking captured client-side. */
  utm: z
    .object({
      source: z.string().max(64).optional(),
      medium: z.string().max(64).optional(),
      campaign: z.string().max(64).optional(),
    })
    .optional(),
});

export async function POST(req: Request) {
  // ─── Rate limit (per IP, 5 reqs/min) ──────────────────────────────────
  const ip = getClientIp(req);
  if (!rateLimit(`contact:${ip}`, { max: 5, windowMs: 60_000 })) {
    return Response.json(
      { ok: false, error: 'rate_limited' },
      { status: 429, headers: { 'Retry-After': '60' } },
    );
  }

  // ─── Parse + validate ─────────────────────────────────────────────────
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return Response.json({ ok: false, error: 'invalid_json' }, { status: 400 });
  }

  const parsed = ContactSchema.safeParse(raw);
  if (!parsed.success) {
    return Response.json({ ok: false, error: 'validation_failed' }, { status: 400 });
  }

  // ─── Honeypot trip → return 200 silently to throw bots off ────────────
  if (parsed.data.website && parsed.data.website.length > 0) {
    return Response.json({ ok: true });
  }

  // ─── Sanitise free-text fields ────────────────────────────────────────
  const name = sanitizeShort(parsed.data.name);
  const email = sanitizeShort(parsed.data.email);
  const message = sanitizeBody(parsed.data.message);
  const phone = parsed.data.phone ? sanitizeShort(parsed.data.phone, 40) : '';

  const subject = `[${site.name}] Lead baru dari ${name}`;
  const text = [
    `Nama: ${name}`,
    `Email: ${email}`,
    phone ? `Telp: ${phone}` : null,
    '',
    'Pesan:',
    message,
  ]
    .filter(Boolean)
    .join('\n');

  const tasks: Promise<unknown>[] = [];

  // ─── Persist to Supabase if configured ────────────────────────────────
  tasks.push(
    saveLead({
      source: 'contact',
      name,
      email,
      phone: phone || null,
      message,
      utm_source: parsed.data.utm?.source ?? null,
      utm_medium: parsed.data.utm?.medium ?? null,
      utm_campaign: parsed.data.utm?.campaign ?? null,
    }).catch((err: unknown) => {
      console.error('[contact] supabase save failed', err);
    }),
  );

  // ─── Email notification ───────────────────────────────────────────────
  if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
    tasks.push(
      sendLeadEmail({ subject, text, replyTo: email }).catch((err: unknown) => {
        console.error('[contact] email failed', err);
      }),
    );
  }

  // ─── WhatsApp notification (Fonnte) ───────────────────────────────────
  if (process.env.FONNTE_TOKEN && site.contact.whatsapp) {
    const waPhone = normalizeIndonesianPhone(site.contact.whatsapp);
    if (waPhone) {
      tasks.push(
        fonnteSend({
          target: waPhone,
          message: `Lead baru dari ${name} (${email}${phone ? `, ${phone}` : ''}):\n\n${message}`,
        }).catch((err: unknown) => {
          console.error('[contact] fonnte failed', err);
        }),
      );
    }
  }

  await Promise.all(tasks);

  return Response.json({ ok: true });
}

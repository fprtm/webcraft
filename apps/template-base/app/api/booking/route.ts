import { z } from 'zod';
import { saveBooking } from '@webcraft/db';
import { sendLeadEmail } from '@webcraft/integrations/email';
import { fonnteSend } from '@webcraft/integrations/whatsapp';
import { site } from '../../../content/site.config';
import { normalizeIndonesianPhone, sanitizeBody, sanitizeShort } from '../../../lib/sanitize';
import { getClientIp, rateLimit } from '../../../lib/rate-limit';

export const runtime = 'nodejs';

const BookingSchema = z.object({
  serviceId: z.string().trim().min(1).max(120),
  serviceName: z.string().trim().max(200).optional(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'invalid_date'),
  time: z.string().regex(/^\d{2}:\d{2}(:\d{2})?$/, 'invalid_time'),
  name: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(8).max(40),
  email: z.string().trim().email().max(200).optional().or(z.literal('')),
  notes: z.string().trim().max(2000).optional(),
  /** Honeypot. */
  website: z.string().max(0).optional(),
});

async function readBody(req: Request): Promise<{ data: unknown; isJson: boolean } | null> {
  const ct = req.headers.get('content-type') ?? '';
  try {
    if (ct.includes('application/json')) {
      return { data: await req.json(), isJson: true };
    }
    const form = await req.formData();
    const obj: Record<string, string> = {};
    form.forEach((value, key) => {
      if (typeof value === 'string') obj[key] = value;
    });
    return { data: obj, isJson: false };
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  // ─── Rate limit (per IP, 10 reqs / 5 min) ─────────────────────────────
  const ip = getClientIp(req);
  if (!rateLimit(`booking:${ip}`, { max: 10, windowMs: 5 * 60_000 })) {
    return Response.json(
      { ok: false, error: 'rate_limited' },
      { status: 429, headers: { 'Retry-After': '300' } },
    );
  }

  const body = await readBody(req);
  if (!body) {
    return Response.json({ ok: false, error: 'invalid_body' }, { status: 400 });
  }

  const parsed = BookingSchema.safeParse(body.data);
  if (!parsed.success) {
    return Response.json({ ok: false, error: 'validation_failed' }, { status: 400 });
  }

  if (parsed.data.website && parsed.data.website.length > 0) {
    return Response.json({ ok: true }); // Honeypot trip
  }

  // ─── Validate booking date is in the future ───────────────────────────
  const scheduled = new Date(`${parsed.data.date}T${parsed.data.time}:00`);
  if (Number.isNaN(scheduled.getTime()) || scheduled.getTime() < Date.now()) {
    return Response.json({ ok: false, error: 'invalid_date_in_past' }, { status: 400 });
  }

  // ─── Sanitise + normalise ─────────────────────────────────────────────
  const name = sanitizeShort(parsed.data.name);
  const phone = sanitizeShort(parsed.data.phone, 40);
  const phoneNormalized = normalizeIndonesianPhone(phone);
  if (!phoneNormalized) {
    return Response.json({ ok: false, error: 'invalid_phone' }, { status: 400 });
  }
  const email = parsed.data.email ? sanitizeShort(parsed.data.email) : '';
  const notes = parsed.data.notes ? sanitizeBody(parsed.data.notes, 2000) : '';
  const serviceId = sanitizeShort(parsed.data.serviceId, 120);
  const serviceName = parsed.data.serviceName
    ? sanitizeShort(parsed.data.serviceName, 200)
    : serviceId;

  const subject = `[${site.name}] Booking baru — ${serviceName} (${parsed.data.date} ${parsed.data.time})`;
  const text = [
    `Layanan: ${serviceName}`,
    `Tanggal: ${parsed.data.date}`,
    `Jam: ${parsed.data.time}`,
    `Nama: ${name}`,
    `Telp: ${phone}`,
    email ? `Email: ${email}` : null,
    notes ? `\nCatatan:\n${notes}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const tasks: Promise<unknown>[] = [];

  // ─── Persist to Supabase ──────────────────────────────────────────────
  tasks.push(
    saveBooking({
      service_id: serviceId,
      service_name: serviceName,
      scheduled_at: scheduled.toISOString(),
      customer_name: name,
      customer_phone: phoneNormalized,
      customer_email: email || null,
      notes: notes || null,
    }).catch((err: unknown) => {
      console.error('[booking] supabase save failed', err);
    }),
  );

  if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
    tasks.push(
      sendLeadEmail({
        subject,
        text,
        ...(email ? { replyTo: email } : {}),
      }).catch((err: unknown) => {
        console.error('[booking] email failed', err);
      }),
    );
  }

  if (process.env.FONNTE_TOKEN && site.contact.whatsapp) {
    const ownerPhone = normalizeIndonesianPhone(site.contact.whatsapp);
    if (ownerPhone) {
      tasks.push(
        fonnteSend({
          target: ownerPhone,
          message: `Booking baru:\n${text}`,
        }).catch((err: unknown) => {
          console.error('[booking] fonnte failed', err);
        }),
      );
    }
  }

  await Promise.all(tasks);

  // ─── If submitted as HTML form, redirect to a same-origin thank-you page ─
  if (!body.isJson) {
    // Construct redirect from the request URL (origin trusted) to avoid
    // open-redirect issues from user-supplied fields.
    const url = new URL('/terima-kasih?type=booking', req.url);
    return Response.redirect(url, 303);
  }

  return Response.json({ ok: true });
}

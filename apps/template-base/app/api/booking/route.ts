import { sendLeadEmail } from '@webcraft/integrations/email';
import { fonnteSend } from '@webcraft/integrations/whatsapp';
import { site } from '../../../content/site.config';

export const runtime = 'nodejs';

interface BookingPayload {
  serviceId?: string;
  serviceName?: string;
  date?: string;
  time?: string;
  name?: string;
  phone?: string;
  email?: string;
  notes?: string;
}

function isPayload(v: unknown): v is BookingPayload {
  return typeof v === 'object' && v !== null;
}

async function readBody(req: Request): Promise<BookingPayload | null> {
  const ct = req.headers.get('content-type') ?? '';
  try {
    if (ct.includes('application/json')) {
      const json: unknown = await req.json();
      return isPayload(json) ? json : null;
    }
    const form = await req.formData();
    const obj: Record<string, string> = {};
    form.forEach((value, key) => {
      if (typeof value === 'string') obj[key] = value;
    });
    return obj as BookingPayload;
  } catch {
    return null;
  }
}

export async function POST(req: Request) {
  const body = await readBody(req);
  if (!body) {
    return Response.json({ ok: false, error: 'invalid_body' }, { status: 400 });
  }

  const { serviceId, serviceName, date, time, name, phone, email, notes } =
    body;
  if (!date || !time || !name || !phone) {
    return Response.json(
      { ok: false, error: 'missing_required_fields' },
      { status: 400 },
    );
  }

  const service = serviceName ?? serviceId ?? 'Layanan';
  const subject = `[${site.name}] Booking baru — ${service} (${date} ${time})`;
  const text = [
    `Layanan: ${service}`,
    `Tanggal: ${date}`,
    `Jam: ${time}`,
    `Nama: ${name}`,
    `Telp: ${phone}`,
    email ? `Email: ${email}` : null,
    notes ? `\nCatatan:\n${notes}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const tasks: Promise<unknown>[] = [];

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
    tasks.push(
      fonnteSend({
        target: site.contact.whatsapp,
        message: `Booking baru:\n${text}`,
      }).catch((err: unknown) => {
        console.error('[booking] fonnte failed', err);
      }),
    );
  }

  await Promise.all(tasks);

  // If submitted as a regular HTML form, redirect to a thank-you page.
  const ct = req.headers.get('content-type') ?? '';
  if (!ct.includes('application/json')) {
    const url = new URL('/terima-kasih?type=booking', req.url);
    return Response.redirect(url, 303);
  }

  return Response.json({ ok: true });
}

import { sendLeadEmail } from '@webcraft/integrations/email';
import { fonnteSend } from '@webcraft/integrations/whatsapp';
import { site } from '../../../content/site.config';

export const runtime = 'nodejs';

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

function isPayload(v: unknown): v is ContactPayload {
  return typeof v === 'object' && v !== null;
}

export async function POST(req: Request) {
  let body: ContactPayload;
  try {
    const json: unknown = await req.json();
    if (!isPayload(json)) throw new Error('invalid body');
    body = json;
  } catch {
    return Response.json({ ok: false, error: 'invalid_json' }, { status: 400 });
  }

  const { name, email, phone, message } = body;
  if (!name || !email || !message) {
    return Response.json(
      { ok: false, error: 'missing_required_fields' },
      { status: 400 },
    );
  }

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

  // Email notif (Gmail SMTP, free 500/day)
  if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
    tasks.push(
      sendLeadEmail({ subject, text, replyTo: email }).catch((err: unknown) => {
        console.error('[contact] email failed', err);
      }),
    );
  }

  // WhatsApp notif (Fonnte free tier)
  if (process.env.FONNTE_TOKEN && site.contact.whatsapp) {
    tasks.push(
      fonnteSend({
        target: site.contact.whatsapp,
        message: `Lead baru dari ${name} (${email}${phone ? `, ${phone}` : ''}):\n\n${message}`,
      }).catch((err: unknown) => {
        console.error('[contact] fonnte failed', err);
      }),
    );
  }

  await Promise.all(tasks);

  return Response.json({ ok: true });
}

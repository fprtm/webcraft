import { saveLead } from '@webcraft/db';
import { parseXenditCallback, verifyXenditWebhook } from '@webcraft/payment';
import { fonnteSend } from '@webcraft/integrations/whatsapp';
import { sendLeadEmail } from '@webcraft/integrations/email';
import { site } from '../../../../content/site.config';
import { normalizeIndonesianPhone } from '../../../../lib/sanitize';

export const runtime = 'nodejs';

/**
 * Xendit posts notifications via the `x-callback-token` header.
 * Configure URL in Xendit dashboard → Settings → Webhooks → Invoices Paid:
 * `https://<domain>/api/payment/xendit-webhook`.
 */
export async function POST(req: Request) {
  if (!verifyXenditWebhook(req.headers)) {
    return Response.json({ received: false, error: 'invalid_token' }, { status: 401 });
  }

  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return Response.json({ received: false, error: 'invalid_json' }, { status: 400 });
  }

  const event = parseXenditCallback(payload);
  if (!event) {
    return Response.json({ received: false, error: 'malformed_payload' }, { status: 400 });
  }

  console.log(`[payment:xendit] ${event.orderId} → ${event.status}`);

  if (event.status === 'paid') {
    await saveLead({
      source: 'quote',
      name: `Order ${event.orderId}`,
      message: `Payment ${event.status} — ${event.amount} IDR via ${event.method ?? 'unknown'}. Tx: ${event.transactionId}`,
    }).catch((err: unknown) => console.error('[xendit-webhook] save failed', err));

    if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
      await sendLeadEmail({
        subject: `[${site.name}] Pembayaran diterima — ${event.orderId}`,
        text: `Order: ${event.orderId}\nStatus: ${event.status}\nAmount: Rp ${event.amount.toLocaleString('id-ID')}\nMetode: ${event.method ?? '-'}\nTx ID: ${event.transactionId}`,
      }).catch((err: unknown) => console.error('[xendit-webhook] email failed', err));
    }

    if (process.env.FONNTE_TOKEN && site.contact.whatsapp) {
      const ownerPhone = normalizeIndonesianPhone(site.contact.whatsapp);
      if (ownerPhone) {
        await fonnteSend({
          target: ownerPhone,
          message: `💰 Pembayaran masuk!\nOrder: ${event.orderId}\nJumlah: Rp ${event.amount.toLocaleString('id-ID')}\nMetode: ${event.method ?? '-'}`,
        }).catch((err: unknown) => console.error('[xendit-webhook] fonnte failed', err));
      }
    }
  }

  return Response.json({ received: true });
}

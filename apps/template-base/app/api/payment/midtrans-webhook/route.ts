import { saveLead } from '@webcraft/db';
import { parseMidtransNotification } from '@webcraft/payment';
import { fonnteSend } from '@webcraft/integrations/whatsapp';
import { sendLeadEmail } from '@webcraft/integrations/email';
import { site } from '../../../../content/site.config';
import { normalizeIndonesianPhone } from '../../../../lib/sanitize';

export const runtime = 'nodejs';

/**
 * Midtrans posts notifications to this URL after payment events.
 * Configure URL in Midtrans dashboard → Settings → Configuration →
 * Payment Notification URL: `https://<domain>/api/payment/midtrans-webhook`.
 *
 * The handler:
 *   1. Parses + verifies SHA-512 signature against MIDTRANS_SERVER_KEY
 *   2. On `paid` status: persist event, alert owner via email + WA
 *   3. Always returns 200 to prevent Midtrans retry storms; failures
 *      logged and reconciled via dashboard if needed.
 */
export async function POST(req: Request) {
  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return Response.json({ received: false, error: 'invalid_json' }, { status: 400 });
  }

  const event = parseMidtransNotification(payload);
  if (!event) {
    // Signature mismatch or malformed payload — never log secrets.
    return Response.json({ received: false, error: 'invalid_signature' }, { status: 401 });
  }

  console.log(`[payment:midtrans] ${event.orderId} → ${event.status}`);

  // Persist as a "lead" of source=quote so retainer team has visibility.
  // (Bookings + payments live separately when DB enabled — see Supabase doc.)
  if (event.status === 'paid') {
    await saveLead({
      source: 'quote',
      name: `Order ${event.orderId}`,
      message: `Payment ${event.status} — ${event.amount} IDR via ${event.method ?? 'unknown'}. Tx: ${event.transactionId}`,
    }).catch((err: unknown) => console.error('[midtrans-webhook] save failed', err));

    if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
      await sendLeadEmail({
        subject: `[${site.name}] Pembayaran diterima — ${event.orderId}`,
        text: `Order: ${event.orderId}\nStatus: ${event.status}\nAmount: Rp ${event.amount.toLocaleString('id-ID')}\nMetode: ${event.method ?? '-'}\nTx ID: ${event.transactionId}`,
      }).catch((err: unknown) => console.error('[midtrans-webhook] email failed', err));
    }

    if (process.env.FONNTE_TOKEN && site.contact.whatsapp) {
      const ownerPhone = normalizeIndonesianPhone(site.contact.whatsapp);
      if (ownerPhone) {
        await fonnteSend({
          target: ownerPhone,
          message: `💰 Pembayaran masuk!\nOrder: ${event.orderId}\nJumlah: Rp ${event.amount.toLocaleString('id-ID')}\nMetode: ${event.method ?? '-'}`,
        }).catch((err: unknown) => console.error('[midtrans-webhook] fonnte failed', err));
      }
    }
  }

  return Response.json({ received: true });
}

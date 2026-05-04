import { createHash } from 'node:crypto';
import type {
  CreatePaymentInput,
  CreatePaymentResult,
  PaymentStatus,
  PaymentWebhookEvent,
} from './types';

/**
 * Midtrans Snap adapter. Server-only. Direct fetch — no SDK dependency.
 *
 * Required env (server-only):
 *   MIDTRANS_SERVER_KEY      — from dashboard
 *   MIDTRANS_IS_PRODUCTION   — "true" / "false"
 *
 * The Midtrans Snap flow:
 *   1. Server calls /snap/v1/transactions with the order details
 *   2. Server returns redirect_url to client
 *   3. Client redirects user to Midtrans-hosted checkout
 *   4. Midtrans posts webhook to /api/payment/midtrans-webhook
 *   5. Webhook verifies SHA-512(orderId + statusCode + grossAmount + serverKey)
 *
 * See docs/payment-setup.md for the full integration.
 */

const SNAP_PROD = 'https://app.midtrans.com/snap/v1/transactions';
const SNAP_SANDBOX = 'https://app.sandbox.midtrans.com/snap/v1/transactions';

function snapEndpoint(): string {
  return process.env.MIDTRANS_IS_PRODUCTION === 'true' ? SNAP_PROD : SNAP_SANDBOX;
}

function authHeader(serverKey: string): string {
  // Midtrans wants Basic auth with serverKey:<empty>.
  return `Basic ${Buffer.from(`${serverKey}:`).toString('base64')}`;
}

export async function createMidtransPayment(
  input: CreatePaymentInput,
): Promise<CreatePaymentResult> {
  const serverKey = process.env.MIDTRANS_SERVER_KEY;
  if (!serverKey) return { ok: false, error: 'midtrans_not_configured' };

  const body = {
    transaction_details: {
      order_id: input.orderId,
      gross_amount: input.amount,
    },
    item_details: input.items.map((it) => ({
      id: it.id,
      name: it.name.slice(0, 50),
      price: it.price,
      quantity: it.quantity ?? 1,
    })),
    customer_details: {
      first_name: input.customer.firstName,
      email: input.customer.email,
      phone: input.customer.phone,
    },
    callbacks: input.successUrl ? { finish: input.successUrl } : undefined,
    custom_field1: input.metadata ? JSON.stringify(input.metadata) : undefined,
  };

  try {
    const res = await fetch(snapEndpoint(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: authHeader(serverKey),
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const text = await res.text();
      return { ok: false, error: `midtrans_${res.status}: ${text.slice(0, 200)}` };
    }
    const json = (await res.json()) as { redirect_url?: string; token?: string };
    if (!json.redirect_url) {
      return { ok: false, error: 'no_redirect_url' };
    }
    return {
      ok: true,
      paymentUrl: json.redirect_url,
      ...(json.token ? { transactionId: json.token } : {}),
    };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'request_failed' };
  }
}

interface MidtransNotificationBody {
  order_id?: string;
  status_code?: string;
  gross_amount?: string;
  signature_key?: string;
  transaction_status?: string;
  transaction_id?: string;
  fraud_status?: string;
  payment_type?: string;
}

/**
 * Verify SHA-512(orderId + statusCode + grossAmount + serverKey) per
 * Midtrans spec. Constant-time comparison via Buffer.compare.
 */
export function verifyMidtransSignature(payload: MidtransNotificationBody): boolean {
  const serverKey = process.env.MIDTRANS_SERVER_KEY;
  if (!serverKey) return false;
  if (
    !payload.order_id ||
    !payload.status_code ||
    !payload.gross_amount ||
    !payload.signature_key
  ) {
    return false;
  }
  const hash = createHash('sha512')
    .update(payload.order_id + payload.status_code + payload.gross_amount + serverKey)
    .digest('hex');
  if (hash.length !== payload.signature_key.length) return false;
  // Constant-time compare to dodge timing attacks.
  return Buffer.compare(Buffer.from(hash), Buffer.from(payload.signature_key)) === 0;
}

/** Map Midtrans transaction_status + fraud_status to our PaymentStatus enum. */
export function mapMidtransStatus(transactionStatus?: string, fraudStatus?: string): PaymentStatus {
  if (transactionStatus === 'capture' && fraudStatus === 'accept') return 'paid';
  if (transactionStatus === 'settlement') return 'paid';
  if (transactionStatus === 'pending') return 'pending';
  if (
    transactionStatus === 'deny' ||
    transactionStatus === 'cancel' ||
    transactionStatus === 'failure'
  ) {
    return 'failed';
  }
  if (transactionStatus === 'expire') return 'expired';
  if (transactionStatus === 'refund' || transactionStatus === 'partial_refund') return 'refunded';
  return 'unknown';
}

export function parseMidtransNotification(payload: unknown): PaymentWebhookEvent | null {
  if (typeof payload !== 'object' || payload === null) return null;
  const p = payload as MidtransNotificationBody;
  if (!verifyMidtransSignature(p)) return null;
  if (!p.order_id || !p.transaction_id) return null;
  return {
    orderId: p.order_id,
    status: mapMidtransStatus(p.transaction_status, p.fraud_status),
    amount: Number(p.gross_amount ?? 0),
    transactionId: p.transaction_id,
    ...(p.payment_type ? { method: p.payment_type } : {}),
    raw: payload,
  };
}

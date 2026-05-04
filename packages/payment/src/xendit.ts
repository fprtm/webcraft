import type {
  CreatePaymentInput,
  CreatePaymentResult,
  PaymentStatus,
  PaymentWebhookEvent,
} from './types';

/**
 * Xendit Invoice adapter. Server-only.
 *
 * Required env (server-only):
 *   XENDIT_SECRET_KEY                — from dashboard → Settings → Developers
 *   XENDIT_WEBHOOK_VERIFICATION_TOKEN — from dashboard → Settings → Webhooks
 *
 * Webhook auth is via the `x-callback-token` header which Xendit sets to
 * the verification token verbatim. Check it on /api/payment/xendit-webhook.
 */

const INVOICE_ENDPOINT = 'https://api.xendit.co/v2/invoices';

function authHeader(secretKey: string): string {
  return `Basic ${Buffer.from(`${secretKey}:`).toString('base64')}`;
}

export async function createXenditPayment(input: CreatePaymentInput): Promise<CreatePaymentResult> {
  const secretKey = process.env.XENDIT_SECRET_KEY;
  if (!secretKey) return { ok: false, error: 'xendit_not_configured' };

  const body = {
    external_id: input.orderId,
    amount: input.amount,
    description: input.items
      .map((it) => it.name)
      .join(', ')
      .slice(0, 200),
    customer: {
      given_names: input.customer.firstName,
      email: input.customer.email,
      mobile_number: input.customer.phone,
    },
    items: input.items.map((it) => ({
      name: it.name.slice(0, 50),
      quantity: it.quantity ?? 1,
      price: it.price,
      category: 'Service',
    })),
    success_redirect_url: input.successUrl,
    failure_redirect_url: input.failureUrl,
    invoice_duration: 86400, // 24h
    currency: 'IDR',
    metadata: input.metadata,
  };

  try {
    const res = await fetch(INVOICE_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: authHeader(secretKey),
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const text = await res.text();
      return { ok: false, error: `xendit_${res.status}: ${text.slice(0, 200)}` };
    }
    const json = (await res.json()) as { invoice_url?: string; id?: string };
    if (!json.invoice_url) return { ok: false, error: 'no_invoice_url' };
    return {
      ok: true,
      paymentUrl: json.invoice_url,
      ...(json.id ? { transactionId: json.id } : {}),
    };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'request_failed' };
  }
}

interface XenditInvoiceCallback {
  id?: string;
  external_id?: string;
  status?: string; // PAID, EXPIRED, FAILED
  paid_amount?: number;
  amount?: number;
  payment_method?: string;
  payment_channel?: string;
}

/** Verify the `x-callback-token` header against `XENDIT_WEBHOOK_VERIFICATION_TOKEN`. */
export function verifyXenditWebhook(headers: Headers): boolean {
  const expected = process.env.XENDIT_WEBHOOK_VERIFICATION_TOKEN;
  if (!expected) return false;
  const provided = headers.get('x-callback-token');
  if (!provided) return false;
  if (provided.length !== expected.length) return false;
  return Buffer.compare(Buffer.from(provided), Buffer.from(expected)) === 0;
}

export function mapXenditStatus(status?: string): PaymentStatus {
  switch ((status ?? '').toUpperCase()) {
    case 'PAID':
    case 'SETTLED':
      return 'paid';
    case 'PENDING':
      return 'pending';
    case 'EXPIRED':
      return 'expired';
    case 'FAILED':
      return 'failed';
    case 'REFUNDED':
      return 'refunded';
    default:
      return 'unknown';
  }
}

export function parseXenditCallback(payload: unknown): PaymentWebhookEvent | null {
  if (typeof payload !== 'object' || payload === null) return null;
  const p = payload as XenditInvoiceCallback;
  if (!p.external_id || !p.id) return null;
  return {
    orderId: p.external_id,
    status: mapXenditStatus(p.status),
    amount: p.paid_amount ?? p.amount ?? 0,
    transactionId: p.id,
    ...(p.payment_channel ? { method: p.payment_channel } : {}),
    raw: payload,
  };
}

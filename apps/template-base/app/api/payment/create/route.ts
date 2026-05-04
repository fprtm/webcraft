import { z } from 'zod';
import { createMidtransPayment, createXenditPayment } from '@webcraft/payment';
import { site } from '../../../../content/site.config';
import { getClientIp, rateLimit } from '../../../../lib/rate-limit';
import { sanitizeShort, normalizeIndonesianPhone } from '../../../../lib/sanitize';

export const runtime = 'nodejs';

const ProviderSchema = z.enum(['midtrans', 'xendit']);

const CreatePaymentSchema = z.object({
  provider: ProviderSchema,
  orderId: z
    .string()
    .min(8)
    .max(120)
    .regex(/^[a-zA-Z0-9_-]+$/),
  amount: z.number().int().positive().max(1_000_000_000),
  items: z
    .array(
      z.object({
        id: z.string().min(1).max(120),
        name: z.string().min(1).max(120),
        price: z.number().int().nonnegative(),
        quantity: z.number().int().positive().max(999).optional(),
      }),
    )
    .min(1)
    .max(50),
  customer: z.object({
    firstName: z.string().min(2).max(120),
    email: z.string().email().max(200),
    phone: z.string().min(8).max(40),
  }),
  metadata: z.record(z.string(), z.string().max(500)).optional(),
});

export async function POST(req: Request) {
  // Rate limit — payment endpoint is more lenient (legitimate user retries OK)
  // but still bounded to dodge brute-force orderId enumeration.
  const ip = getClientIp(req);
  if (!rateLimit(`payment:${ip}`, { max: 20, windowMs: 60_000 })) {
    return Response.json({ ok: false, error: 'rate_limited' }, { status: 429 });
  }

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return Response.json({ ok: false, error: 'invalid_json' }, { status: 400 });
  }

  const parsed = CreatePaymentSchema.safeParse(raw);
  if (!parsed.success) {
    return Response.json({ ok: false, error: 'validation_failed' }, { status: 400 });
  }

  const data = parsed.data;
  // Defensive: ensure items.sum == amount so a client can't request a low
  // amount with high-value items (or vice versa).
  const itemSum = data.items.reduce((sum, it) => sum + it.price * (it.quantity ?? 1), 0);
  if (itemSum !== data.amount) {
    return Response.json({ ok: false, error: 'amount_mismatch' }, { status: 400 });
  }

  const phone = normalizeIndonesianPhone(data.customer.phone);
  if (!phone) {
    return Response.json({ ok: false, error: 'invalid_phone' }, { status: 400 });
  }

  // Derive same-origin redirect URLs from the request URL (no open redirect).
  const origin = new URL(req.url).origin;
  const successUrl = `${origin}/terima-kasih?type=payment`;
  const failureUrl = `${origin}/terima-kasih?type=payment-failed`;

  const input = {
    orderId: data.orderId,
    amount: data.amount,
    items: data.items,
    customer: {
      firstName: sanitizeShort(data.customer.firstName, 120),
      email: sanitizeShort(data.customer.email, 200),
      phone,
    },
    successUrl,
    failureUrl,
    ...(data.metadata ? { metadata: data.metadata } : {}),
  };

  const result =
    data.provider === 'midtrans'
      ? await createMidtransPayment(input)
      : await createXenditPayment(input);

  if (!result.ok) {
    console.error(`[payment:${data.provider}]`, result.error);
    return Response.json({ ok: false, error: result.error }, { status: 502 });
  }

  return Response.json({
    ok: true,
    paymentUrl: result.paymentUrl,
    ...(result.transactionId ? { transactionId: result.transactionId } : {}),
  });
}

// Hint to clients that GET is unsupported (helps debugging when someone
// hits the endpoint in a browser).
export function GET() {
  return Response.json({ ok: false, error: 'method_not_allowed' }, { status: 405 });
}

// Site is referenced for env-checks in future enrichment (e.g. logging
// site name). Keep import to avoid TS unused-import dance.
void site;

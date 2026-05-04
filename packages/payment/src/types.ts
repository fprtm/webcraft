/** Common payment shapes used by both Midtrans and Xendit adapters. */

export interface PaymentItem {
  /** SKU / service ID. */
  id: string;
  /** Display name, max 50 chars. */
  name: string;
  /** Unit price in IDR (integer rupiah, no decimals). */
  price: number;
  /** Quantity. Default 1. */
  quantity?: number | undefined;
}

export interface CustomerInfo {
  firstName: string;
  email: string;
  phone: string;
}

export interface CreatePaymentInput {
  /** Unique order ID — must not repeat between attempts. Recommend `ord_<uuid>`. */
  orderId: string;
  amount: number;
  items: PaymentItem[];
  customer: CustomerInfo;
  /** Where the user lands after success. Must be same-origin to your site. */
  successUrl?: string | undefined;
  /** Where the user lands after failure / cancel. */
  failureUrl?: string | undefined;
  /** Free-form metadata stored with the transaction (e.g. bookingId). */
  metadata?: Record<string, string> | undefined;
}

export interface CreatePaymentResult {
  ok: boolean;
  /** Hosted checkout URL the user is redirected to. */
  paymentUrl?: string | undefined;
  /** Provider-side transaction ID (for webhook reconciliation). */
  transactionId?: string | undefined;
  error?: string | undefined;
}

export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'expired' | 'refunded' | 'unknown';

export interface PaymentWebhookEvent {
  /** Original orderId from CreatePaymentInput. */
  orderId: string;
  status: PaymentStatus;
  amount: number;
  /** Provider transaction ID. */
  transactionId: string;
  /** Provider payment method used (qris, gopay, va, cc, ...). */
  method?: string | undefined;
  /** Raw provider payload for downstream logging. */
  raw: unknown;
}

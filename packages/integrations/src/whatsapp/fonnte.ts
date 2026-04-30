/**
 * Send a WhatsApp message via Fonnte (https://fonnte.com).
 *
 * Free tier: 1 device, manual pairing through Fonnte dashboard. Token
 * read from `process.env.FONNTE_TOKEN` unless overridden.
 *
 * Server-only — never call from a client component, the token must
 * not be bundled.
 */
export interface FonnteSendOptions {
  /** Destination MSISDN — any format, will be normalised to digits. */
  target: string;
  /** Message body. */
  message: string;
  /** Override env token. */
  token?: string;
  /** API base; override only for testing. */
  endpoint?: string;
}

export interface FonnteSendResult {
  ok: boolean;
  status: number;
  /** Raw Fonnte response body parsed as JSON when possible. */
  body: unknown;
}

const DEFAULT_ENDPOINT = 'https://api.fonnte.com/send';

export async function fonnteSend({
  target,
  message,
  token = process.env.FONNTE_TOKEN,
  endpoint = DEFAULT_ENDPOINT,
}: FonnteSendOptions): Promise<FonnteSendResult> {
  if (!token) {
    throw new Error('[fonnteSend] FONNTE_TOKEN is not configured');
  }
  const normalized = target.replace(/\D+/g, '');
  const form = new URLSearchParams({ target: normalized, message });
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      Authorization: token,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: form.toString(),
  });
  let body: unknown;
  try {
    body = await res.json();
  } catch {
    body = await res.text();
  }
  return { ok: res.ok, status: res.status, body };
}

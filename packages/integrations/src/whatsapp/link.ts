/**
 * Build a `https://wa.me/<number>?text=<msg>` link.
 *
 * Strips non-digits from the number so callers can pass `+62 812 …`,
 * `0812 …`, or `62812…` and still get a valid wa.me URL. When a leading
 * `0` is detected and a `defaultCountryCode` is supplied, the leading
 * zero is replaced with that country code (Indonesia "62" by default).
 */
export interface BuildWaLinkOptions {
  /** Phone number; any format. Required. */
  phone: string;
  /** Pre-filled message body. */
  message?: string;
  /** Country code to apply when phone starts with `0`. Defaults to `62`. */
  defaultCountryCode?: string;
}

export function buildWaLink({
  phone,
  message,
  defaultCountryCode = '62',
}: BuildWaLinkOptions): string {
  const digits = phone.replace(/\D+/g, '');
  const normalized = digits.startsWith('0')
    ? `${defaultCountryCode}${digits.slice(1)}`
    : digits;
  const base = `https://wa.me/${normalized}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

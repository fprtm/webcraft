import type { SiteConfig } from '@webcraft/types';
import { buildWaLink } from '@webcraft/integrations/whatsapp';

/** Shortcut: build a wa.me link from a SiteConfig. */
export function siteWaLink(site: SiteConfig, message?: string | undefined): string {
  const opts: { phone: string; message?: string } = { phone: site.contact.whatsapp };
  const msg = message ?? site.contact.waDefaultMessage;
  if (msg !== undefined) opts.message = msg;
  return buildWaLink(opts);
}

/**
 * Allow-list URL schemes for `<a href>` and `<button onClick>` targets.
 *
 * Defends against `javascript:`, `data:`, `vbscript:` injection if a content
 * editor (or a future CMS feed) ever produces a malicious href. Returns `#`
 * when the input fails validation so the link is harmless but visible to QA.
 */
const ALLOWED_HREF_SCHEMES = /^(?:https?:|wa:|mailto:|tel:|sms:)/i;

export function safeHref(href: string | undefined): string {
  if (!href) return '#';
  // Anchor + relative paths are always safe (browser resolves to current origin).
  if (href.startsWith('#') || href.startsWith('/')) return href;
  if (ALLOWED_HREF_SCHEMES.test(href)) return href;
  return '#';
}

/** Format an IDR amount with thousands separators. */
export function formatIdr(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

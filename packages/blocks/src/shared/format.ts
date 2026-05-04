import type { SiteConfig } from '@webcraft/types';
import { buildWaLink } from '@webcraft/integrations/whatsapp';

/** Shortcut: build a wa.me link from a SiteConfig. */
export function siteWaLink(site: SiteConfig, message?: string | undefined): string {
  const opts: { phone: string; message?: string } = { phone: site.contact.whatsapp };
  const msg = message ?? site.contact.waDefaultMessage;
  if (msg !== undefined) opts.message = msg;
  return buildWaLink(opts);
}

/** Format an IDR amount with thousands separators. */
export function formatIdr(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

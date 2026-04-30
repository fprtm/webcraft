import type { SiteConfig } from '@webcraft/types';
import { buildWaLink } from '@webcraft/integrations/whatsapp';

/** Shortcut: build a wa.me link from a SiteConfig. */
export function siteWaLink(site: SiteConfig, message?: string): string {
  return buildWaLink({
    phone: site.contact.whatsapp,
    message: message ?? site.contact.waDefaultMessage,
  });
}

/** Format an IDR amount with thousands separators. */
export function formatIdr(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

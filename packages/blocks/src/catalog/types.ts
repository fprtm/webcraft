import type { Product, Service } from '@webcraft/types';

/**
 * A catalog item is any record with a slug, name, description, optional price/image/category.
 * Both `Service` and `Product` already satisfy this shape, so the same Catalog block can render
 * services, products, or portfolio items without per-vertical components.
 */
export type CatalogItem = Service | Product;

export interface CatalogData {
  heading?: string;
  subheading?: string;
  items: CatalogItem[];
  /** Optional CTA label per card (e.g. "Pesan via WA"). */
  ctaLabel?: string;
  /** Where each card links. If omitted, cards link to `/${item.slug}`. */
  hrefBuilder?: (item: CatalogItem) => string;
}

export function getCatalogItemImage(item: CatalogItem): string | undefined {
  if ('images' in item && Array.isArray(item.images) && item.images.length > 0) {
    return item.images[0];
  }
  if ('image' in item && typeof item.image === 'string') {
    return item.image;
  }
  return undefined;
}

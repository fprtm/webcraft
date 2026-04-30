export interface ListingItem {
  id: string;
  title: string;
  /** Primary classification (e.g. property type, region). Used by the filter. */
  category: string;
  /** Free-form attributes shown as a small spec strip (e.g. "3 KT • 2 KM • 90 m²"). */
  specs?: string[];
  price?: number;
  priceLabel?: string;
  image: string;
  href?: string;
  /** Optional textual address or coordinates label. */
  address?: string;
}

export interface ListingData {
  heading?: string;
  subheading?: string;
  items: ListingItem[];
  /** Optional explicit category list; otherwise derived from items. */
  categories?: string[];
  /** Map embed URL for `map-with-list` variant. */
  mapEmbedUrl?: string;
}

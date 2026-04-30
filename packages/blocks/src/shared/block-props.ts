import type { SiteConfig } from '@webcraft/types';

/**
 * Every block receives the full SiteConfig (so it can read brand,
 * contact, etc.) plus an optional preset slot of structured `data`.
 *
 * Generic over the data shape so each block keeps a typed signature.
 */
export interface BlockComponentProps<TData = unknown> {
  site: SiteConfig;
  data?: TData;
}

import type {
  BlockInstance,
  BlockName,
  IndustryPreset,
  SchemaBusinessType,
} from '@webcraft/types';

/**
 * Defines an industry preset: which blocks render on the homepage by default,
 * which schema.org type the business is, which content collections must exist,
 * and which integrations make sense out of the box.
 *
 * Apps consume this via `applyPreset(site, preset)` to materialize a default
 * `site.pages.home` sequence — but a SiteConfig may always override.
 */
export interface IndustryPresetConfig {
  id: IndustryPreset;
  name: string;
  description: string;
  /** Default homepage block sequence — apps can override per-client. */
  defaultHomepage: BlockInstance[];
  /** Schema.org type used by `localBusinessSchema` when the client doesn't set one. */
  defaultSchemaType: SchemaBusinessType;
  /** Pages a client should publish to look complete (slugs without leading /). */
  recommendedPages: string[];
  /** Data collections this preset assumes exist in `content/data/`. */
  requiredData: string[];
  /** Optional data collections that unlock extra blocks. */
  optionalData: string[];
  /** Block names that often appear in this preset (used by CLI scaffolding). */
  recommendedBlocks: BlockName[];
  /** Free-tier integrations recommended for this vertical. */
  recommendedIntegrations: ReadonlyArray<
    'whatsapp' | 'email' | 'analytics' | 'pixel' | 'gtm'
  >;
}

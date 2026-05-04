import type { BlockInstance, BlockName, IndustryPreset, SchemaBusinessType } from '@webcraft/types';

/**
 * Q&A pattern + content hints per preset. Drives AEO copywriting (PRD BAB 3.5)
 * and helps onboarding write FAQ + hero copy that ranks for the right intents.
 */
export interface ContentTemplates {
  /** FAQ question patterns to seed onboarding. Replace placeholders with brand. */
  faqPatterns: string[];
  /** Hero headline patterns — outcome-first, 5-second test (PRD BAB 5.1 Pilar 2). */
  heroPatterns: string[];
  /** Trust copy used in CTA / footer ("Trusted by 500+ patients", etc.). */
  trustPatterns?: string[];
}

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
  recommendedIntegrations: ReadonlyArray<'whatsapp' | 'email' | 'analytics' | 'pixel' | 'gtm'>;
  /** Onboarding aid — Q&A and copy patterns optimised for this niche's search intents. */
  contentTemplates?: ContentTemplates;
}

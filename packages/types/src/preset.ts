/**
 * Industry preset identifiers — see PRD BAB 2.5.
 * Each preset = block sequence default + content templates + schema type.
 */
export type IndustryPreset =
  | 'local-service'
  | 'product-showcase'
  | 'booking-first'
  | 'catalog-heavy';

export const INDUSTRY_PRESETS: readonly IndustryPreset[] = [
  'local-service',
  'product-showcase',
  'booking-first',
  'catalog-heavy',
] as const;

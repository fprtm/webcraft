import type { IndustryPreset } from '@webcraft/types';
import { bookingFirstPreset } from './booking-first';
import { catalogHeavyPreset } from './catalog-heavy';
import { localServicePreset } from './local-service';
import { productShowcasePreset } from './product-showcase';
import type { IndustryPresetConfig } from './types';

export type { IndustryPresetConfig, ContentTemplates } from './types';
export { bookingFirstPreset } from './booking-first';
export { catalogHeavyPreset } from './catalog-heavy';
export { localServicePreset } from './local-service';
export { productShowcasePreset } from './product-showcase';

/** Lookup map; expand as more presets land. */
export const PRESETS: Partial<Record<IndustryPreset, IndustryPresetConfig>> = {
  'local-service': localServicePreset,
  'product-showcase': productShowcasePreset,
  'booking-first': bookingFirstPreset,
  'catalog-heavy': catalogHeavyPreset,
};

export function getPreset(id: IndustryPreset): IndustryPresetConfig | undefined {
  return PRESETS[id];
}

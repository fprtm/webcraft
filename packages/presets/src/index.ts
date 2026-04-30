import type { IndustryPreset } from '@webcraft/types';
import { localServicePreset } from './local-service';
import type { IndustryPresetConfig } from './types';

export type { IndustryPresetConfig } from './types';
export { localServicePreset } from './local-service';

/** Lookup map; expand as more presets land. */
export const PRESETS: Partial<Record<IndustryPreset, IndustryPresetConfig>> = {
  'local-service': localServicePreset,
};

export function getPreset(id: IndustryPreset): IndustryPresetConfig | undefined {
  return PRESETS[id];
}

import type { PricingTier } from '@webcraft/types';

export interface PricingData {
  heading?: string;
  subheading?: string;
  tiers: PricingTier[];
}

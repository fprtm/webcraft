import type { Service } from '@webcraft/types';

/**
 * Features blocks reuse the Service shape so a preset can point either
 * at `data.services` or at a separate `features` collection without
 * duplicating fields.
 */
export interface FeaturesData {
  heading?: string;
  subheading?: string;
  items: Service[];
}

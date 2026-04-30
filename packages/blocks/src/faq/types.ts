import type { Faq } from '@webcraft/types';

export interface FaqBlockData {
  heading?: string;
  subheading?: string;
  items: Faq[];
}

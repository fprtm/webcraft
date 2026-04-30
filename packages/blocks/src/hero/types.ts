import type { ReactNode } from 'react';

/** Shared payload shape for every Hero variant. */
export interface HeroData {
  headline: string;
  subheadline?: string;
  /** Primary call-to-action — usually leads to wa.me or /kontak. */
  ctaPrimary?: HeroCta;
  ctaSecondary?: HeroCta;
  /** Hero image (absolute or `/public` path). */
  image?: string;
  /** Optional overline / eyebrow text. */
  eyebrow?: string;
  /** For `video-bg` variant. */
  videoSrc?: string;
  /** Custom node when copy needs richer markup. */
  bodyNode?: ReactNode;
}

export interface HeroCta {
  label: string;
  /** Either a literal href OR the special token `wa:` to use site whatsapp. */
  href: string;
  variant?: 'default' | 'outline' | 'secondary';
}

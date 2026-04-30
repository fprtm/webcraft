export interface CtaData {
  heading: string;
  subheading?: string;
  ctaPrimary?: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
  /** For banner-split: optional image. */
  image?: string;
  /** For wa-floating: override default WA message. */
  waMessage?: string;
}

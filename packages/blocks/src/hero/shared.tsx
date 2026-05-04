import { Button } from '@webcraft/ui/button';
import { safeHref, siteWaLink } from '../shared';
import type { BlockComponentProps } from '../shared';
import type { HeroCta, HeroData } from './types';
import type { SiteConfig } from '@webcraft/types';

function resolveHref(cta: HeroCta, site: SiteConfig): string {
  if (cta.href === 'wa:') return siteWaLink(site);
  return safeHref(cta.href);
}

export function HeroCtaButton({ cta, site }: { cta: HeroCta; site: SiteConfig }) {
  return (
    <Button asChild variant={cta.variant ?? 'default'} size="lg">
      <a href={resolveHref(cta, site)}>{cta.label}</a>
    </Button>
  );
}

/** Default Hero copy fallback drawn from SiteConfig identity. */
export function fallbackHero(site: SiteConfig): HeroData {
  return {
    headline: site.name,
    subheadline: site.tagline,
  };
}

export function resolveHeroData(site: SiteConfig, data?: HeroData): HeroData {
  if (!data) return fallbackHero(site);
  return data;
}

export type { BlockComponentProps };

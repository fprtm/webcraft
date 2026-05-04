import { Button } from '@webcraft/ui/button';
import type { BlockComponentProps } from '../shared';
import { safeHref, siteWaLink } from '../shared';
import type { CtaData } from './types';
import type { SiteConfig } from '@webcraft/types';

function resolveHref(href: string, site: SiteConfig): string {
  return href === 'wa:' ? siteWaLink(site) : href;
}

export function CtaBannerSimple({ site, data }: BlockComponentProps<CtaData>) {
  if (!data) return null;
  return (
    <section className="bg-primary text-primary-foreground px-6 py-16 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          {data.heading}
        </h2>
        {data.subheading ? (
          <p className="mt-4 text-base leading-7 opacity-90">{data.subheading}</p>
        ) : null}
        {data.ctaPrimary || data.ctaSecondary ? (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {data.ctaPrimary ? (
              <Button asChild variant="secondary" size="lg">
                <a href={safeHref(resolveHref(data.ctaPrimary.href, site))}>
                  {data.ctaPrimary.label}
                </a>
              </Button>
            ) : null}
            {data.ctaSecondary ? (
              <Button asChild variant="outline" size="lg">
                <a href={safeHref(resolveHref(data.ctaSecondary.href, site))}>
                  {data.ctaSecondary.label}
                </a>
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}

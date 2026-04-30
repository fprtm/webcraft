import { Button } from '@webcraft/ui/button';
import type { BlockComponentProps } from '../shared';
import { siteWaLink } from '../shared';
import type { CtaData } from './types';
import type { SiteConfig } from '@webcraft/types';

function resolveHref(href: string, site: SiteConfig): string {
  return href === 'wa:' ? siteWaLink(site) : href;
}

/**
 * Compact CTA strip designed to sit above the footer.
 */
export function CtaFooterCta({ site, data }: BlockComponentProps<CtaData>) {
  if (!data) return null;
  return (
    <section className="border-t border-border bg-background px-6 py-12 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {data.heading}
          </h2>
          {data.subheading ? (
            <p className="mt-1 text-sm text-muted-foreground">{data.subheading}</p>
          ) : null}
        </div>
        {data.ctaPrimary ? (
          <Button asChild size="lg">
            <a href={resolveHref(data.ctaPrimary.href, site)}>
              {data.ctaPrimary.label}
            </a>
          </Button>
        ) : null}
      </div>
    </section>
  );
}

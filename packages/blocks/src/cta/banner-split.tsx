import Image from 'next/image';
import { Button } from '@webcraft/ui/button';
import type { BlockComponentProps } from '../shared';
import { safeHref, siteWaLink } from '../shared';
import type { CtaData } from './types';
import type { SiteConfig } from '@webcraft/types';

function resolveHref(href: string, site: SiteConfig): string {
  return href === 'wa:' ? siteWaLink(site) : href;
}

export function CtaBannerSplit({ site, data }: BlockComponentProps<CtaData>) {
  if (!data) return null;
  return (
    <section className="px-6 py-16 sm:py-20 lg:px-8">
      <div className="bg-muted/40 mx-auto grid max-w-6xl items-center gap-10 rounded-2xl p-8 sm:p-12 lg:grid-cols-2">
        <div>
          <h2 className="text-foreground text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
            {data.heading}
          </h2>
          {data.subheading ? (
            <p className="text-muted-foreground mt-3 text-base leading-7">{data.subheading}</p>
          ) : null}
          {data.ctaPrimary ? (
            <div className="mt-6">
              <Button asChild size="lg">
                <a href={safeHref(resolveHref(data.ctaPrimary.href, site))}>
                  {data.ctaPrimary.label}
                </a>
              </Button>
            </div>
          ) : null}
        </div>
        {data.image ? (
          <div className="bg-background relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image
              src={data.image}
              alt={data.heading}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}

import Image from 'next/image';
import type { BlockComponentProps } from '../shared';
import { FadeIn, SlideIn } from '../motion';
import { HeroCtaButton, resolveHeroData } from './shared';
import type { HeroData } from './types';

export function HeroSplitWithCta({ site, data }: BlockComponentProps<HeroData>) {
  const d = resolveHeroData(site, data);
  return (
    <section className="px-6 py-20 sm:py-28 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <SlideIn direction="left">
          {d.eyebrow ? (
            <p className="text-primary text-sm font-medium uppercase tracking-wider">{d.eyebrow}</p>
          ) : null}
          <h1 className="text-foreground mt-3 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            {d.headline}
          </h1>
          {d.subheadline ? (
            <p className="text-muted-foreground mt-6 text-lg leading-8">{d.subheadline}</p>
          ) : null}
          {d.bodyNode}
          {d.ctaPrimary || d.ctaSecondary ? (
            <div className="mt-8 flex flex-wrap gap-4">
              {d.ctaPrimary ? <HeroCtaButton cta={d.ctaPrimary} site={site} /> : null}
              {d.ctaSecondary ? (
                <HeroCtaButton
                  cta={{ ...d.ctaSecondary, variant: d.ctaSecondary.variant ?? 'outline' }}
                  site={site}
                />
              ) : null}
            </div>
          ) : null}
        </SlideIn>
        {d.image ? (
          <FadeIn delay={0.1}>
            <div className="bg-muted relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
              <Image
                src={d.image}
                alt={d.headline}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </FadeIn>
        ) : null}
      </div>
    </section>
  );
}

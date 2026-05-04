import type { BlockComponentProps } from '../shared';
import { FadeIn, SlideIn } from '../motion';
import { HeroCtaButton, resolveHeroData } from './shared';
import type { HeroData } from './types';

export function HeroCentered({ site, data }: BlockComponentProps<HeroData>) {
  const d = resolveHeroData(site, data);
  return (
    <section className="relative isolate overflow-hidden px-6 py-24 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <SlideIn direction="up">
          {d.eyebrow ? (
            <p className="text-primary text-sm font-medium uppercase tracking-wider">{d.eyebrow}</p>
          ) : null}
          <h1 className="text-foreground mt-3 text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
            {d.headline}
          </h1>
          {d.subheadline ? (
            <p className="text-muted-foreground mt-6 text-lg leading-8">{d.subheadline}</p>
          ) : null}
          {d.bodyNode}
        </SlideIn>
        {d.ctaPrimary || d.ctaSecondary ? (
          <FadeIn delay={0.2}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              {d.ctaPrimary ? <HeroCtaButton cta={d.ctaPrimary} site={site} /> : null}
              {d.ctaSecondary ? (
                <HeroCtaButton
                  cta={{ ...d.ctaSecondary, variant: d.ctaSecondary.variant ?? 'outline' }}
                  site={site}
                />
              ) : null}
            </div>
          </FadeIn>
        ) : null}
      </div>
    </section>
  );
}

import type { BlockComponentProps } from '../shared';
import { HeroCtaButton, resolveHeroData } from './shared';
import type { HeroData } from './types';

export function HeroCentered({ site, data }: BlockComponentProps<HeroData>) {
  const d = resolveHeroData(site, data);
  return (
    <section className="relative isolate overflow-hidden px-6 py-24 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        {d.eyebrow ? (
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            {d.eyebrow}
          </p>
        ) : null}
        <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-6xl">
          {d.headline}
        </h1>
        {d.subheadline ? (
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            {d.subheadline}
          </p>
        ) : null}
        {d.bodyNode}
        {d.ctaPrimary || d.ctaSecondary ? (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            {d.ctaPrimary ? <HeroCtaButton cta={d.ctaPrimary} site={site} /> : null}
            {d.ctaSecondary ? (
              <HeroCtaButton
                cta={{ ...d.ctaSecondary, variant: d.ctaSecondary.variant ?? 'outline' }}
                site={site}
              />
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}

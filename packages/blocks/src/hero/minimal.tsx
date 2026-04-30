import type { BlockComponentProps } from '../shared';
import { HeroCtaButton, resolveHeroData } from './shared';
import type { HeroData } from './types';

export function HeroMinimal({ site, data }: BlockComponentProps<HeroData>) {
  const d = resolveHeroData(site, data);
  return (
    <section className="px-6 py-20 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-2xl">
        {d.eyebrow ? (
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            {d.eyebrow}
          </p>
        ) : null}
        <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {d.headline}
        </h1>
        {d.subheadline ? (
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            {d.subheadline}
          </p>
        ) : null}
        {d.ctaPrimary ? (
          <div className="mt-6">
            <HeroCtaButton cta={d.ctaPrimary} site={site} />
          </div>
        ) : null}
      </div>
    </section>
  );
}

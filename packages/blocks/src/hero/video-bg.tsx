import type { BlockComponentProps } from '../shared';
import { HeroCtaButton, resolveHeroData } from './shared';
import type { HeroData } from './types';

export function HeroVideoBg({ site, data }: BlockComponentProps<HeroData>) {
  const d = resolveHeroData(site, data);
  return (
    <section className="relative isolate overflow-hidden">
      {d.videoSrc ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={d.image}
        >
          <source src={d.videoSrc} type="video/mp4" />
        </video>
      ) : null}
      <div className="absolute inset-0 bg-foreground/60" />
      <div className="relative mx-auto max-w-3xl px-6 py-32 text-center text-background sm:py-44 lg:px-8">
        {d.eyebrow ? (
          <p className="text-sm font-medium uppercase tracking-wider opacity-90">
            {d.eyebrow}
          </p>
        ) : null}
        <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight sm:text-6xl">
          {d.headline}
        </h1>
        {d.subheadline ? (
          <p className="mt-6 text-lg leading-8 opacity-90">{d.subheadline}</p>
        ) : null}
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

import { Check } from 'lucide-react';
import { Button } from '@webcraft/ui/button';
import Link from 'next/link';
import type { BlockComponentProps } from '../shared';
import { formatIdr, siteWaLink } from '../shared';
import type { PricingData } from './types';

export function PricingHeader({ heading, subheading }: { heading?: string; subheading?: string }) {
  if (!heading && !subheading) return null;
  return (
    <header className="mx-auto mb-12 max-w-2xl text-center">
      {heading ? <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{heading}</h2> : null}
      {subheading ? <p className="mt-3 text-base text-muted-foreground">{subheading}</p> : null}
    </header>
  );
}

export function PricingCards({ site, data }: BlockComponentProps<PricingData>) {
  if (!data || data.tiers.length === 0) return null;
  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        <PricingHeader heading={data.heading} subheading={data.subheading} />
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {data.tiers.map((tier) => {
            const ctaHref =
              tier.ctaHref === 'wa:' ? siteWaLink(site) : tier.ctaHref ?? siteWaLink(site);
            return (
              <article
                key={tier.name}
                className={`flex flex-col rounded-2xl border p-6 ${
                  tier.recommended
                    ? 'border-primary bg-primary/5 shadow-lg'
                    : 'border-border bg-card'
                }`}
              >
                {tier.recommended ? (
                  <span className="mb-3 inline-block self-start rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    Paling Populer
                  </span>
                ) : null}
                <h3 className="text-xl font-bold">{tier.name}</h3>
                {tier.description ? (
                  <p className="mt-1 text-sm text-muted-foreground">{tier.description}</p>
                ) : null}
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold">{formatIdr(tier.price)}</span>
                  {tier.period ? (
                    <span className="text-sm text-muted-foreground">/{tier.period}</span>
                  ) : null}
                </div>
                <ul className="mt-6 space-y-2 text-sm">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild className="mt-8" variant={tier.recommended ? 'default' : 'outline'}>
                  <Link href={ctaHref}>{tier.ctaLabel ?? 'Pilih Paket'}</Link>
                </Button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

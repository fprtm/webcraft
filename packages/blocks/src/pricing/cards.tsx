import { Check } from 'lucide-react';
import { Button } from '@webcraft/ui/button';
import Link from 'next/link';
import type { BlockComponentProps } from '../shared';
import { formatIdr, safeHref, siteWaLink } from '../shared';
import type { PricingData } from './types';

export function PricingHeader({
  heading,
  subheading,
}: {
  heading?: string | undefined;
  subheading?: string | undefined;
}) {
  if (!heading && !subheading) return null;
  return (
    <header className="mx-auto mb-12 max-w-2xl text-center">
      {heading ? (
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{heading}</h2>
      ) : null}
      {subheading ? <p className="text-muted-foreground mt-3 text-base">{subheading}</p> : null}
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
              tier.ctaHref === 'wa:' ? siteWaLink(site) : (tier.ctaHref ?? siteWaLink(site));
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
                  <span className="bg-primary text-primary-foreground mb-3 inline-block self-start rounded-full px-3 py-1 text-xs font-semibold">
                    Paling Populer
                  </span>
                ) : null}
                <h3 className="text-xl font-bold">{tier.name}</h3>
                {tier.description ? (
                  <p className="text-muted-foreground mt-1 text-sm">{tier.description}</p>
                ) : null}
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-bold">{formatIdr(tier.price)}</span>
                  {tier.period ? (
                    <span className="text-muted-foreground text-sm">/{tier.period}</span>
                  ) : null}
                </div>
                <ul className="mt-6 space-y-2 text-sm">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="text-primary mt-0.5 h-4 w-4 flex-shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild className="mt-8" variant={tier.recommended ? 'default' : 'outline'}>
                  <Link href={safeHref(ctaHref)}>{tier.ctaLabel ?? 'Pilih Paket'}</Link>
                </Button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

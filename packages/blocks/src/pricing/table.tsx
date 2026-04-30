import { Check, X } from 'lucide-react';
import type { BlockComponentProps } from '../shared';
import { formatIdr } from '../shared';
import { PricingHeader } from './cards';
import type { PricingData } from './types';

/**
 * Builds the union set of feature labels across all tiers and shows a tick
 * if a tier includes that feature, otherwise an X. Best for SaaS-style comparison.
 */
export function PricingTable({ data }: BlockComponentProps<PricingData>) {
  if (!data || data.tiers.length === 0) return null;
  const allFeatures = Array.from(
    new Set(data.tiers.flatMap((t) => t.features)),
  );

  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        <PricingHeader heading={data.heading} subheading={data.subheading} />
        <div className="mx-auto max-w-5xl overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="py-4 pr-4 font-semibold">Fitur</th>
                {data.tiers.map((tier) => (
                  <th key={tier.name} className="py-4 px-4 text-center font-semibold">
                    <div className="text-base">{tier.name}</div>
                    <div className="mt-1 text-lg text-primary">
                      {formatIdr(tier.price)}
                      {tier.period ? (
                        <span className="text-xs text-muted-foreground">/{tier.period}</span>
                      ) : null}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {allFeatures.map((feature) => (
                <tr key={feature} className="border-b border-border/50">
                  <td className="py-3 pr-4">{feature}</td>
                  {data.tiers.map((tier) => (
                    <td key={tier.name} className="py-3 px-4 text-center">
                      {tier.features.includes(feature) ? (
                        <Check className="mx-auto h-4 w-4 text-primary" />
                      ) : (
                        <X className="mx-auto h-4 w-4 text-muted-foreground/40" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

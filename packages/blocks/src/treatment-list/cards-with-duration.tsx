import { Clock, Tag } from 'lucide-react';
import { Button } from '@webcraft/ui/button';
import { safeHref, siteWaLink } from '../shared';
import type { BlockComponentProps } from '../shared';
import type { SiteConfig } from '@webcraft/types';
import type { TreatmentListData } from './types';

export function TreatmentListCardsWithDuration({
  site,
  data,
}: BlockComponentProps<TreatmentListData>) {
  if (!data || data.treatments.length === 0) return null;

  const waHref = data.ctaWhatsapp
    ? siteWaLink(site as SiteConfig, data.ctaWhatsapp)
    : siteWaLink(site as SiteConfig);

  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto mb-12 max-w-2xl text-center">
          {data.heading ? <h2 className="text-3xl font-bold md:text-4xl">{data.heading}</h2> : null}
          {data.subheading ? <p className="text-muted-foreground mt-3">{data.subheading}</p> : null}
        </header>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.treatments.map((t, i) => (
            <div
              key={i}
              className="border-border bg-card group relative flex flex-col rounded-2xl border p-6 shadow-sm transition hover:shadow-md"
            >
              {t.badge ? (
                <span className="bg-primary/10 text-primary absolute right-4 top-4 rounded-full px-2.5 py-0.5 text-xs font-medium">
                  {t.badge}
                </span>
              ) : null}
              <h3 className="text-lg font-semibold">{t.name}</h3>
              {t.description ? (
                <p className="text-muted-foreground mt-2 text-sm">{t.description}</p>
              ) : null}
              <div className="text-muted-foreground mt-4 flex items-center gap-4 text-sm">
                {t.duration ? (
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {t.duration}
                  </span>
                ) : null}
                {t.price ? (
                  <span className="text-foreground flex items-center gap-1 font-medium">
                    <Tag className="h-3.5 w-3.5" />
                    {t.price}
                  </span>
                ) : null}
              </div>
              {t.benefits && t.benefits.length > 0 ? (
                <ul className="text-muted-foreground mt-4 space-y-1.5 text-sm">
                  {t.benefits.map((b, j) => (
                    <li key={j} className="flex items-start gap-1.5">
                      <span className="text-primary mt-0.5">✓</span>
                      {b}
                    </li>
                  ))}
                </ul>
              ) : null}
              <div className="mt-auto pt-5">
                <Button asChild variant="outline" size="sm" className="w-full">
                  <a href={safeHref(waHref)} target="_blank" rel="noopener noreferrer">
                    {data.ctaLabel ?? 'Konsultasi Gratis'}
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

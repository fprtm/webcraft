import { Clock } from 'lucide-react';
import { Button } from '@webcraft/ui/button';
import { safeHref, siteWaLink } from '../shared';
import type { BlockComponentProps } from '../shared';
import type { SiteConfig } from '@webcraft/types';
import type { TreatmentListData } from './types';

export function TreatmentListListWithPrice({ site, data }: BlockComponentProps<TreatmentListData>) {
  if (!data || data.treatments.length === 0) return null;

  const waHref = data.ctaWhatsapp
    ? siteWaLink(site as SiteConfig, data.ctaWhatsapp)
    : siteWaLink(site as SiteConfig);

  return (
    <section className="bg-muted/20 py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto mb-12 max-w-2xl text-center">
          {data.heading ? <h2 className="text-3xl font-bold md:text-4xl">{data.heading}</h2> : null}
          {data.subheading ? <p className="text-muted-foreground mt-3">{data.subheading}</p> : null}
        </header>
        <div className="divide-border border-border bg-card mx-auto max-w-3xl divide-y rounded-2xl border">
          {data.treatments.map((t, i) => (
            <div key={i} className="flex items-start justify-between gap-4 px-6 py-5">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold">{t.name}</h3>
                  {t.badge ? (
                    <span className="bg-primary/10 text-primary rounded-full px-2 py-0.5 text-xs font-medium">
                      {t.badge}
                    </span>
                  ) : null}
                </div>
                {t.description ? (
                  <p className="text-muted-foreground mt-1 text-sm">{t.description}</p>
                ) : null}
                {t.duration ? (
                  <span className="text-muted-foreground mt-2 flex items-center gap-1 text-xs">
                    <Clock className="h-3 w-3" />
                    {t.duration}
                  </span>
                ) : null}
              </div>
              <div className="shrink-0 text-right">
                {t.price ? (
                  <p className="text-foreground text-sm font-semibold">{t.price}</p>
                ) : null}
                <Button asChild variant="ghost" size="sm" className="mt-1 h-7 text-xs">
                  <a href={safeHref(waHref)} target="_blank" rel="noopener noreferrer">
                    {data.ctaLabel ?? 'Booking'}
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

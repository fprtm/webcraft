import { Mail, MapPin, Phone } from 'lucide-react';
import type { BlockComponentProps } from '../shared';

export interface MapData {
  /** Override the embed URL on `site.contact.googleMapsEmbedUrl`. */
  embedUrl?: string;
  heading?: string;
  height?: number;
}

export function MapEmbedGoogle({ site, data }: BlockComponentProps<MapData>) {
  const url = data?.embedUrl ?? site.contact.googleMapsEmbedUrl;
  if (!url) return null;
  const height = data?.height ?? 450;
  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        {data?.heading ? (
          <h2 className="mb-8 text-center text-2xl font-bold md:text-3xl">{data.heading}</h2>
        ) : null}
        <div className="overflow-hidden rounded-2xl border border-border">
          <iframe
            src={url}
            title="Lokasi"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="w-full"
            style={{ height, border: 0 }}
          />
        </div>
      </div>
    </section>
  );
}

export function MapEmbedWithInfo({ site, data }: BlockComponentProps<MapData>) {
  const url = data?.embedUrl ?? site.contact.googleMapsEmbedUrl;
  if (!url) return null;
  const height = data?.height ?? 450;
  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        {data?.heading ? (
          <h2 className="mb-10 text-center text-2xl font-bold md:text-3xl">{data.heading}</h2>
        ) : null}
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="overflow-hidden rounded-2xl border border-border">
            <iframe
              src={url}
              title="Lokasi"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="w-full"
              style={{ height, border: 0 }}
            />
          </div>
          <aside className="rounded-2xl border border-border bg-card p-6">
            <h3 className="text-lg font-semibold">{site.name}</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <dd>
                  {site.contact.address}, {site.contact.city}
                </dd>
              </div>
              <div className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <dd>{site.contact.phone}</dd>
              </div>
              <div className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                <dd>{site.contact.email}</dd>
              </div>
            </dl>
            {site.contact.operationalHours.length > 0 ? (
              <>
                <h4 className="mt-6 text-sm font-semibold">Jam Operasional</h4>
                <dl className="mt-2 space-y-1 text-sm">
                  {site.contact.operationalHours.map((h) => (
                    <div key={h.day} className="flex justify-between gap-4">
                      <dt className="text-muted-foreground">{h.day}</dt>
                      <dd>{h.hours}</dd>
                    </div>
                  ))}
                </dl>
              </>
            ) : null}
          </aside>
        </div>
      </div>
    </section>
  );
}

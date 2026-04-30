import type { BlockComponentProps } from '../shared';
import { ListingCard, ListingHeader } from './shared';
import type { ListingData } from './types';

export function ListingMapWithList({ site, data }: BlockComponentProps<ListingData>) {
  if (!data || data.items.length === 0) return null;
  const mapUrl = data.mapEmbedUrl ?? site.contact.googleMapsEmbedUrl;

  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        <ListingHeader heading={data.heading} subheading={data.subheading} />
        <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
          {mapUrl ? (
            <div className="sticky top-24 h-[640px] overflow-hidden rounded-2xl border border-border lg:h-auto lg:min-h-[640px]">
              <iframe
                src={mapUrl}
                title="Peta listing"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          ) : (
            <div className="flex min-h-[400px] items-center justify-center rounded-2xl border border-dashed border-border text-sm text-muted-foreground">
              Konfigurasi `googleMapsEmbedUrl` di site config untuk menampilkan peta.
            </div>
          )}
          <div className="grid max-h-[640px] gap-4 overflow-y-auto pr-2">
            {data.items.map((item) => (
              <ListingCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

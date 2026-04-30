import Image from 'next/image';
import Link from 'next/link';
import type { BlockComponentProps } from '../shared';
import { CatalogHeader, resolveCatalogHref } from './grid';
import type { CatalogData } from './types';
import { getCatalogItemImage } from './types';

/**
 * CSS columns-based masonry. No JS, no Pinterest layout shifts.
 * Best for portfolio / gallery-like catalogs where image heights vary.
 */
export function CatalogMasonry({ data }: BlockComponentProps<CatalogData>) {
  if (!data || data.items.length === 0) return null;
  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        <CatalogHeader heading={data.heading} subheading={data.subheading} />
        <div className="mx-auto max-w-6xl columns-1 gap-4 sm:columns-2 lg:columns-3">
          {data.items.map((item) => {
            const image = getCatalogItemImage(item);
            const href = resolveCatalogHref(data, item);
            return (
              <Link
                key={item.slug}
                href={href}
                className="group mb-4 block break-inside-avoid overflow-hidden rounded-lg bg-muted"
              >
                {image ? (
                  <div className="relative w-full">
                    <Image
                      src={image}
                      alt={item.name}
                      width={600}
                      height={800}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                ) : null}
                <div className="p-4">
                  <h3 className="text-base font-semibold">{item.name}</h3>
                  {item.category ? (
                    <p className="mt-1 text-xs text-muted-foreground">{item.category}</p>
                  ) : null}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

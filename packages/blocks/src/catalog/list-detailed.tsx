import { Button } from '@webcraft/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import type { BlockComponentProps } from '../shared';
import { formatIdr } from '../shared';
import { CatalogHeader, resolveCatalogHref } from './grid';
import type { CatalogData } from './types';
import { getCatalogItemImage } from './types';

export function CatalogListDetailed({ data }: BlockComponentProps<CatalogData>) {
  if (!data || data.items.length === 0) return null;
  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        <CatalogHeader heading={data.heading} subheading={data.subheading} />
        <ul className="mx-auto max-w-5xl space-y-10">
          {data.items.map((item, idx) => {
            const image = getCatalogItemImage(item);
            const href = resolveCatalogHref(data, item);
            const reverse = idx % 2 === 1;
            return (
              <li
                key={item.slug}
                className={`grid gap-8 md:grid-cols-2 md:items-center ${
                  reverse ? 'md:[&>div:first-child]:order-2' : ''
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-muted">
                  {image ? (
                    <Image
                      src={image}
                      alt={item.name}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  ) : null}
                </div>
                <div>
                  {item.category ? (
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                      {item.category}
                    </p>
                  ) : null}
                  <h3 className="mt-2 text-2xl font-bold">{item.name}</h3>
                  {item.longDescription || item.description ? (
                    <p className="mt-3 text-muted-foreground">
                      {item.longDescription ?? item.description}
                    </p>
                  ) : null}
                  {item.price ? (
                    <p className="mt-4 text-xl font-semibold text-primary">
                      {('priceLabel' in item && item.priceLabel) || formatIdr(item.price)}
                    </p>
                  ) : null}
                  <Button asChild className="mt-6">
                    <Link href={href}>{data.ctaLabel ?? 'Selengkapnya'}</Link>
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@webcraft/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import type { BlockComponentProps } from '../shared';
import { formatIdr } from '../shared';
import type { CatalogData } from './types';
import { getCatalogItemAlt, getCatalogItemImage } from './types';

export function CatalogHeader({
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

export function resolveCatalogHref(data: CatalogData, item: CatalogData['items'][number]): string {
  if (data.hrefBuilder) return data.hrefBuilder(item);
  return `/${item.slug}`;
}

export function CatalogGrid({ data }: BlockComponentProps<CatalogData>) {
  if (!data || data.items.length === 0) return null;
  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        <CatalogHeader heading={data.heading} subheading={data.subheading} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item) => (
            <CatalogCard key={item.slug} data={data} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CatalogCard({ data, item }: { data: CatalogData; item: CatalogData['items'][number] }) {
  const href = resolveCatalogHref(data, item);
  const image = getCatalogItemImage(item);
  return (
    <Link href={href} className="group block">
      <Card className="h-full overflow-hidden transition-shadow hover:shadow-lg">
        {image ? (
          <div className="bg-muted relative aspect-[4/3] w-full overflow-hidden">
            <Image
              src={image}
              alt={getCatalogItemAlt(item)}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        ) : null}
        <CardHeader>
          <CardTitle className="text-xl">{item.name}</CardTitle>
          {item.description ? (
            <CardDescription className="line-clamp-3">{item.description}</CardDescription>
          ) : null}
        </CardHeader>
        {item.price ? (
          <CardContent>
            <p className="text-primary text-lg font-semibold">
              {('priceLabel' in item && item.priceLabel) || formatIdr(item.price)}
            </p>
          </CardContent>
        ) : null}
      </Card>
    </Link>
  );
}

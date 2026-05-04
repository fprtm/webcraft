import Image from 'next/image';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { formatIdr } from '../shared';
import type { ListingItem } from './types';

export function ListingCard({ item }: { item: ListingItem }) {
  const inner = (
    <>
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <span className="bg-background/90 text-foreground absolute left-3 top-3 rounded-full px-2 py-1 text-xs font-semibold">
          {item.category}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-semibold">{item.title}</h3>
        {item.address ? (
          <p className="text-muted-foreground mt-1 flex items-center gap-1 text-sm">
            <MapPin className="h-3.5 w-3.5" />
            {item.address}
          </p>
        ) : null}
        {item.specs && item.specs.length > 0 ? (
          <p className="text-muted-foreground mt-2 text-sm">{item.specs.join(' • ')}</p>
        ) : null}
        {typeof item.price === 'number' ? (
          <p className="text-primary mt-3 text-lg font-bold">{formatIdr(item.price)}</p>
        ) : item.priceLabel ? (
          <p className="text-primary mt-3 text-lg font-bold">{item.priceLabel}</p>
        ) : null}
      </div>
    </>
  );
  return (
    <article className="border-border bg-card group overflow-hidden rounded-2xl border transition hover:shadow-lg">
      {item.href ? (
        <Link href={item.href} className="block">
          {inner}
        </Link>
      ) : (
        inner
      )}
    </article>
  );
}

export function ListingHeader({
  heading,
  subheading,
}: {
  heading?: string | undefined;
  subheading?: string | undefined;
}) {
  if (!heading && !subheading) return null;
  return (
    <header className="mx-auto mb-10 max-w-2xl text-center">
      {heading ? <h2 className="text-3xl font-bold md:text-4xl">{heading}</h2> : null}
      {subheading ? <p className="text-muted-foreground mt-3">{subheading}</p> : null}
    </header>
  );
}

export function uniqueCategories(items: ListingItem[]): string[] {
  return Array.from(new Set(items.map((i) => i.category)));
}

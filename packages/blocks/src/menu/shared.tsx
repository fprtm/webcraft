import Image from 'next/image';
import { formatIdr } from '../shared';
import type { MenuItem } from './types';

export function MenuItemCard({ item }: { item: MenuItem }) {
  return (
    <article className="flex gap-4 rounded-xl border border-border bg-card p-4">
      {item.image ? (
        <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover"
            sizes="80px"
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-semibold">{item.name}</h3>
          <span className="text-sm font-bold text-primary">{formatIdr(item.price)}</span>
        </div>
        {item.description ? (
          <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
        ) : null}
        {item.tags && item.tags.length > 0 ? (
          <ul className="mt-2 flex flex-wrap gap-1">
            {item.tags.map((t) => (
              <li
                key={t}
                className="rounded-full bg-muted px-2 py-0.5 text-xs uppercase tracking-wide text-muted-foreground"
              >
                {t}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}

export function MenuHeader({
  heading,
  subheading,
}: {
  heading?: string;
  subheading?: string;
}) {
  if (!heading && !subheading) return null;
  return (
    <header className="mx-auto mb-10 max-w-2xl text-center">
      {heading ? <h2 className="text-3xl font-bold md:text-4xl">{heading}</h2> : null}
      {subheading ? <p className="mt-3 text-muted-foreground">{subheading}</p> : null}
    </header>
  );
}

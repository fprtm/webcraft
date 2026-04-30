'use client';

import { useMemo, useState } from 'react';
import type { BlockComponentProps } from '../shared';
import { ListingCard, ListingHeader, uniqueCategories } from './shared';
import type { ListingData } from './types';

const ALL = '__all__';

export function ListingGridWithFilter({ data }: BlockComponentProps<ListingData>) {
  const [active, setActive] = useState<string>(ALL);
  const cats = data?.categories ?? (data ? uniqueCategories(data.items) : []);
  const filtered = useMemo(() => {
    if (!data) return [];
    return active === ALL ? data.items : data.items.filter((i) => i.category === active);
  }, [data, active]);

  if (!data || data.items.length === 0) return null;

  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        <ListingHeader heading={data.heading} subheading={data.subheading} />
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => setActive(ALL)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              active === ALL
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/70'
            }`}
          >
            Semua
          </button>
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setActive(c)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                active === c
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/70'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <ListingCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

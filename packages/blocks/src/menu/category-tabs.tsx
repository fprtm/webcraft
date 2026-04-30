'use client';

import { useState } from 'react';
import type { BlockComponentProps } from '../shared';
import { MenuHeader, MenuItemCard } from './shared';
import type { MenuData } from './types';

export function MenuCategoryTabs({ data }: BlockComponentProps<MenuData>) {
  const [active, setActive] = useState(0);
  if (!data || data.categories.length === 0) return null;
  const current = data.categories[active]!;

  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        <MenuHeader heading={data.heading} subheading={data.subheading} />
        <div role="tablist" className="mb-8 flex flex-wrap justify-center gap-2">
          {data.categories.map((cat, idx) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={idx === active}
              onClick={() => setActive(idx)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                idx === active
                  ? 'bg-primary text-primary-foreground shadow'
                  : 'bg-muted text-muted-foreground hover:bg-muted/70'
              }`}
              type="button"
            >
              {cat.name}
            </button>
          ))}
        </div>
        <div className="mx-auto grid max-w-4xl gap-3 md:grid-cols-2">
          {current.items.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

import type { BlockComponentProps } from '../shared';
import { MenuHeader, MenuItemCard } from './shared';
import type { MenuData } from './types';

export function MenuListGrouped({ data }: BlockComponentProps<MenuData>) {
  if (!data || data.categories.length === 0) return null;
  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        <MenuHeader heading={data.heading} subheading={data.subheading} />
        <div className="mx-auto max-w-4xl space-y-12">
          {data.categories.map((cat) => (
            <div key={cat.id}>
              <h3 className="mb-4 border-b border-border pb-2 text-2xl font-bold">
                {cat.name}
              </h3>
              <div className="grid gap-3 md:grid-cols-2">
                {cat.items.map((item) => (
                  <MenuItemCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

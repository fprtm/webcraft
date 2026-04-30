import type { BlockComponentProps } from '../shared';
import { FeaturesHeader } from './shared';
import type { FeaturesData } from './types';

export function FeaturesIconsGrid({ data }: BlockComponentProps<FeaturesData>) {
  if (!data?.items?.length) return null;
  return (
    <section className="px-6 py-20 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <FeaturesHeader heading={data.heading} subheading={data.subheading} />
        <ul className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item) => (
            <li key={item.slug} className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <span className="text-lg font-semibold">
                  {item.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  {item.name}
                </h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

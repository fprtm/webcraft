import Image from 'next/image';
import type { BlockComponentProps } from '../shared';
import { FeaturesHeader } from './shared';
import type { FeaturesData } from './types';

export function FeaturesAlternatingImage({
  data,
}: BlockComponentProps<FeaturesData>) {
  if (!data?.items?.length) return null;
  return (
    <section className="px-6 py-20 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-20">
        <FeaturesHeader heading={data.heading} subheading={data.subheading} />
        {data.items.map((item, idx) => (
          <div
            key={item.slug}
            className={`grid items-center gap-10 lg:grid-cols-2 ${
              idx % 2 === 1 ? 'lg:[&>div:first-child]:order-2' : ''
            }`}
          >
            <div>
              <h3 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {item.name}
              </h3>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                {item.longDescription ?? item.description}
              </p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
              {item.image ? (
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

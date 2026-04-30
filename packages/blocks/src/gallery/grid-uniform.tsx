import Image from 'next/image';
import type { BlockComponentProps } from '../shared';
import { GalleryHeader } from './masonry';
import type { GalleryData } from './types';

export function GalleryGridUniform({ data }: BlockComponentProps<GalleryData>) {
  if (!data || data.items.length === 0) return null;
  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        <GalleryHeader heading={data.heading} subheading={data.subheading} />
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {data.items.map((item, idx) => (
            <div
              key={`${item.src}-${idx}`}
              className="relative aspect-square overflow-hidden rounded-lg bg-muted"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

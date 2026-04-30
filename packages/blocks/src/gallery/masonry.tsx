import Image from 'next/image';
import type { BlockComponentProps } from '../shared';
import type { GalleryData } from './types';

export function GalleryHeader({ heading, subheading }: { heading?: string; subheading?: string }) {
  if (!heading && !subheading) return null;
  return (
    <header className="mx-auto mb-12 max-w-2xl text-center">
      {heading ? <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{heading}</h2> : null}
      {subheading ? <p className="mt-3 text-base text-muted-foreground">{subheading}</p> : null}
    </header>
  );
}

export function GalleryMasonry({ data }: BlockComponentProps<GalleryData>) {
  if (!data || data.items.length === 0) return null;
  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        <GalleryHeader heading={data.heading} subheading={data.subheading} />
        <div className="mx-auto max-w-6xl columns-2 gap-3 sm:columns-3 lg:columns-4">
          {data.items.map((item, idx) => (
            <figure
              key={`${item.src}-${idx}`}
              className="mb-3 overflow-hidden rounded-lg break-inside-avoid"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={600}
                height={800}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                className="h-auto w-full object-cover"
              />
              {item.caption ? (
                <figcaption className="mt-1 text-xs text-muted-foreground">
                  {item.caption}
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

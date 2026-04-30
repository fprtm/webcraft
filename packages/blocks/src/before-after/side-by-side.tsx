import Image from 'next/image';
import type { BlockComponentProps } from '../shared';
import type { BeforeAfterData } from './types';

export function BeforeAfterSideBySide({ data }: BlockComponentProps<BeforeAfterData>) {
  if (!data || data.pairs.length === 0) return null;
  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto mb-10 max-w-2xl text-center">
          {data.heading ? (
            <h2 className="text-3xl font-bold md:text-4xl">{data.heading}</h2>
          ) : null}
          {data.subheading ? (
            <p className="mt-3 text-muted-foreground">{data.subheading}</p>
          ) : null}
        </header>
        <div className="mx-auto grid max-w-6xl gap-12">
          {data.pairs.map((pair) => (
            <figure key={pair.afterSrc} className="space-y-3">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                    Sebelum
                  </p>
                  <div className="relative aspect-video overflow-hidden rounded-2xl border border-border">
                    <Image
                      src={pair.beforeSrc}
                      alt={`${pair.alt} (sebelum)`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-semibold uppercase tracking-wide text-primary">
                    Sesudah
                  </p>
                  <div className="relative aspect-video overflow-hidden rounded-2xl border border-primary/30">
                    <Image
                      src={pair.afterSrc}
                      alt={`${pair.alt} (sesudah)`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                </div>
              </div>
              {pair.caption ? (
                <figcaption className="text-center text-sm text-muted-foreground">
                  {pair.caption}
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

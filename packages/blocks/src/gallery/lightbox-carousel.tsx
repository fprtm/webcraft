'use client';

import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { BlockComponentProps } from '../shared';
import { GalleryHeader } from './masonry';
import type { GalleryData } from './types';

export function GalleryLightboxCarousel({ data }: BlockComponentProps<GalleryData>) {
  const [active, setActive] = useState<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  // Always declare hooks before any early return.
  useEffect(() => {
    if (active === null) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setActive(null);
      else if (e.key === 'ArrowLeft')
        setActive((i) =>
          i === null ? null : (i - 1 + (data?.items.length ?? 0)) % (data?.items.length ?? 1),
        );
      else if (e.key === 'ArrowRight')
        setActive((i) => (i === null ? null : (i + 1) % (data?.items.length ?? 1)));
    }
    document.addEventListener('keydown', handleKey);
    // Focus the close button so SR users land in the dialog.
    closeBtnRef.current?.focus();
    // Lock body scroll while lightbox open.
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
      // Restore focus to the trigger that opened the lightbox.
      triggerRef.current?.focus();
    };
  }, [active, data?.items.length]);

  if (!data || data.items.length === 0) return null;
  const items = data.items;
  const close = () => setActive(null);
  const prev = () => setActive((i) => (i === null ? null : (i - 1 + items.length) % items.length));
  const next = () => setActive((i) => (i === null ? null : (i + 1) % items.length));

  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        <GalleryHeader heading={data.heading} subheading={data.subheading} />
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((item, idx) => (
            <button
              key={`${item.src}-${idx}`}
              type="button"
              onClick={(e) => {
                triggerRef.current = e.currentTarget;
                setActive(idx);
              }}
              className="bg-muted relative aspect-square overflow-hidden rounded-lg transition-opacity hover:opacity-90"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {active !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={close}
        >
          <button
            ref={closeBtnRef}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              close();
            }}
            aria-label="Tutup"
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Sebelumnya"
            className="absolute left-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Berikutnya"
            className="absolute right-4 top-1/2 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
          <figure
            className="relative max-h-[90vh] w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={items[active]!.src}
              alt={items[active]!.alt}
              width={1600}
              height={1200}
              className="mx-auto h-auto max-h-[80vh] w-auto rounded-lg object-contain"
            />
            {items[active]!.caption ? (
              <figcaption className="mt-3 text-center text-sm text-white/80">
                {items[active]!.caption}
              </figcaption>
            ) : null}
          </figure>
        </div>
      ) : null}
    </section>
  );
}

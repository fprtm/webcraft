'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import type { BlockComponentProps } from '../shared';
import type { BeforeAfterData, BeforeAfterPair } from './types';

function Slider({ pair }: { pair: BeforeAfterPair }) {
  const [position, setPosition] = useState(50);
  const [isPointerDown, setIsPointerDown] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, pct)));
  };

  return (
    <figure className="space-y-2">
      <div
        ref={ref}
        role="slider"
        aria-label="Geser untuk membandingkan sebelum dan sesudah"
        aria-orientation="horizontal"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`${Math.round(position)}% sesudah terlihat`}
        tabIndex={0}
        onPointerMove={(e) => {
          // `e.buttons === 1` is mouse-only; touch/pen drag use captured pointer.
          if (isPointerDown || e.buttons === 1) updateFromClientX(e.clientX);
        }}
        onPointerDown={(e) => {
          (e.target as HTMLElement).setPointerCapture(e.pointerId);
          setIsPointerDown(true);
          updateFromClientX(e.clientX);
        }}
        onPointerUp={() => setIsPointerDown(false)}
        onPointerCancel={() => setIsPointerDown(false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') setPosition((p) => Math.max(0, p - 5));
          else if (e.key === 'ArrowRight') setPosition((p) => Math.min(100, p + 5));
          else if (e.key === 'Home') setPosition(0);
          else if (e.key === 'End') setPosition(100);
          else if (e.key === 'PageUp') setPosition((p) => Math.min(100, p + 10));
          else if (e.key === 'PageDown') setPosition((p) => Math.max(0, p - 10));
          else return;
          e.preventDefault();
        }}
        className="border-border relative aspect-video w-full touch-none select-none overflow-hidden rounded-2xl border"
      >
        <Image
          src={pair.afterSrc}
          alt={`${pair.alt} (sesudah)`}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 1024px"
        />
        <div
          className="absolute inset-y-0 left-0 overflow-hidden"
          style={{ width: `${position}%` }}
        >
          <Image
            src={pair.beforeSrc}
            alt={`${pair.alt} (sebelum)`}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 1024px"
            style={{ width: `${100 / (position / 100 || 1)}%`, maxWidth: 'none' }}
          />
        </div>
        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-1 bg-white shadow-lg"
          style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
        >
          <div className="text-primary absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xs font-bold shadow-md">
            ⇄
          </div>
        </div>
        <span className="absolute left-3 top-3 rounded bg-black/60 px-2 py-0.5 text-xs font-medium text-white">
          Sebelum
        </span>
        <span className="absolute right-3 top-3 rounded bg-black/60 px-2 py-0.5 text-xs font-medium text-white">
          Sesudah
        </span>
      </div>
      {pair.caption ? (
        <figcaption className="text-muted-foreground text-sm">{pair.caption}</figcaption>
      ) : null}
    </figure>
  );
}

export function BeforeAfterSlider({ data }: BlockComponentProps<BeforeAfterData>) {
  if (!data || data.pairs.length === 0) return null;
  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto mb-10 max-w-2xl text-center">
          {data.heading ? <h2 className="text-3xl font-bold md:text-4xl">{data.heading}</h2> : null}
          {data.subheading ? <p className="text-muted-foreground mt-3">{data.subheading}</p> : null}
        </header>
        <div className="mx-auto grid max-w-5xl gap-10">
          {data.pairs.map((pair) => (
            <Slider key={pair.afterSrc} pair={pair} />
          ))}
        </div>
      </div>
    </section>
  );
}

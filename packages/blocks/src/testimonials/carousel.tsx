'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@webcraft/ui/button';
import { Card, CardContent } from '@webcraft/ui/card';
import type { BlockComponentProps } from '../shared';
import { TestimonialStars, TestimonialsHeader } from './shared';
import type { TestimonialsData } from './types';

/**
 * Single-item carousel — uses native state, no external slider lib.
 * For full-fat behaviour (auto-play, swipe inertia) swap in
 * embla-carousel later; this keeps the bundle small.
 */
export function TestimonialsCarousel({
  data,
}: BlockComponentProps<TestimonialsData>) {
  const [index, setIndex] = useState(0);
  if (!data?.items?.length) return null;
  const total = data.items.length;
  const t = data.items[index]!;
  const goPrev = () => setIndex((i) => (i - 1 + total) % total);
  const goNext = () => setIndex((i) => (i + 1) % total);

  return (
    <section className="px-6 py-20 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <TestimonialsHeader heading={data.heading} subheading={data.subheading} />
        <Card className="mt-10">
          <CardContent className="space-y-4 pt-6 text-center">
            <TestimonialStars rating={t.rating} />
            <p className="text-balance text-base leading-7 text-foreground sm:text-lg">
              “{t.text}”
            </p>
            <div>
              <p className="text-sm font-semibold text-foreground">{t.name}</p>
              {t.role ? (
                <p className="text-xs text-muted-foreground">{t.role}</p>
              ) : null}
            </div>
          </CardContent>
        </Card>
        <div className="mt-6 flex items-center justify-center gap-3">
          <Button
            variant="outline"
            size="icon"
            onClick={goPrev}
            aria-label="Testimoni sebelumnya"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-xs text-muted-foreground">
            {index + 1} / {total}
          </span>
          <Button
            variant="outline"
            size="icon"
            onClick={goNext}
            aria-label="Testimoni berikutnya"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}

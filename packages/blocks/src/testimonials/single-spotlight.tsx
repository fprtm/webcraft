import type { BlockComponentProps } from '../shared';
import { TestimonialStars, TestimonialsHeader } from './shared';
import type { TestimonialsData } from './types';

/**
 * Spotlight on the first testimonial — used as a "voice of the customer"
 * accent block, not a list. Items beyond [0] are ignored intentionally.
 */
export function TestimonialsSingleSpotlight({
  data,
}: BlockComponentProps<TestimonialsData>) {
  const t = data?.items?.[0];
  if (!t) return null;
  return (
    <section className="bg-primary/5 px-6 py-20 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <TestimonialsHeader heading={data?.heading} subheading={data?.subheading} />
        <div className="mt-10 flex flex-col items-center gap-4">
          <TestimonialStars rating={t.rating} />
          <blockquote className="text-balance text-xl font-medium leading-8 text-foreground sm:text-2xl">
            “{t.text}”
          </blockquote>
          <div>
            <p className="text-sm font-semibold text-foreground">{t.name}</p>
            {t.role ? (
              <p className="text-xs text-muted-foreground">{t.role}</p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

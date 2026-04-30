import { Card, CardContent } from '@webcraft/ui/card';
import type { BlockComponentProps } from '../shared';
import { TestimonialStars, TestimonialsHeader } from './shared';
import type { TestimonialsData } from './types';

export function TestimonialsCardsGrid({
  data,
}: BlockComponentProps<TestimonialsData>) {
  if (!data?.items?.length) return null;
  return (
    <section className="px-6 py-20 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <TestimonialsHeader heading={data.heading} subheading={data.subheading} />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((t) => (
            <Card key={`${t.name}-${t.text.slice(0, 20)}`}>
              <CardContent className="space-y-3 pt-6">
                <TestimonialStars rating={t.rating} />
                <p className="text-sm leading-6 text-foreground">“{t.text}”</p>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  {t.role ? (
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  ) : null}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Card, CardContent } from '@webcraft/ui/card';
import type { BlockComponentProps } from '../shared';
import { FadeIn, StaggerContainer, StaggerItem } from '../motion';
import { TestimonialStars, TestimonialsHeader } from './shared';
import type { TestimonialsData } from './types';

export function TestimonialsCardsGrid({ data }: BlockComponentProps<TestimonialsData>) {
  if (!data?.items?.length) return null;
  return (
    <section className="px-6 py-20 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <FadeIn>
          <TestimonialsHeader heading={data.heading} subheading={data.subheading} />
        </FadeIn>
        <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((t) => (
            <StaggerItem key={`${t.name}-${t.text.slice(0, 20)}`}>
              <Card>
                <CardContent className="space-y-3 pt-6">
                  <TestimonialStars rating={t.rating} />
                  <p className="text-foreground text-sm leading-6">“{t.text}”</p>
                  <div>
                    <p className="text-foreground text-sm font-semibold">{t.name}</p>
                    {t.role ? <p className="text-muted-foreground text-xs">{t.role}</p> : null}
                  </div>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@webcraft/ui/card';
import type { BlockComponentProps } from '../shared';
import { formatIdr } from '../shared';
import { FadeIn, StaggerContainer, StaggerItem } from '../motion';
import { FeaturesHeader } from './shared';
import type { FeaturesData } from './types';

export function FeaturesCardsElevated({ data }: BlockComponentProps<FeaturesData>) {
  if (!data?.items?.length) return null;
  return (
    <section className="bg-muted/30 px-6 py-20 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <FadeIn>
          <FeaturesHeader heading={data.heading} subheading={data.subheading} />
        </FadeIn>
        <StaggerContainer className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item) => {
            const priceLabel =
              item.priceLabel ??
              (typeof item.price === 'number' ? formatIdr(item.price) : undefined);
            return (
              <StaggerItem key={item.slug}>
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle>{item.name}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                  {priceLabel ? (
                    <CardContent>
                      <p className="text-primary text-base font-semibold">{priceLabel}</p>
                    </CardContent>
                  ) : null}
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}

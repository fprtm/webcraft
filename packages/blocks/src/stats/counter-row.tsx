import type { BlockComponentProps } from '../shared';
import { CountUp, FadeIn, StaggerContainer, StaggerItem } from '../motion';
import type { StatsData } from './types';

function formatStat(value: number): string {
  return value.toLocaleString('id-ID');
}

export function StatsCounterRow({ data }: BlockComponentProps<StatsData>) {
  if (!data || data.items.length === 0) return null;
  return (
    <section className="bg-muted/30 py-16">
      <div className="container mx-auto px-4">
        {data.heading ? (
          <FadeIn>
            <h2 className="mb-10 text-center text-2xl font-bold md:text-3xl">{data.heading}</h2>
          </FadeIn>
        ) : null}
        <StaggerContainer>
          <dl className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
            {data.items.map((stat) => (
              <StaggerItem key={stat.label}>
                <div>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <div className="text-primary text-4xl font-bold md:text-5xl">
                      <CountUp value={stat.value} format={formatStat} />
                      {stat.suffix ?? ''}
                    </div>
                    <div className="text-muted-foreground mt-2 text-sm">{stat.label}</div>
                  </dd>
                </div>
              </StaggerItem>
            ))}
          </dl>
        </StaggerContainer>
      </div>
    </section>
  );
}

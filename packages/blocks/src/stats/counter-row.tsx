import type { BlockComponentProps } from '../shared';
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
          <h2 className="mb-10 text-center text-2xl font-bold md:text-3xl">{data.heading}</h2>
        ) : null}
        <dl className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
          {data.items.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <div className="text-4xl font-bold text-primary md:text-5xl">
                  {formatStat(stat.value)}
                  {stat.suffix ?? ''}
                </div>
                <div className="mt-2 text-sm text-muted-foreground">{stat.label}</div>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

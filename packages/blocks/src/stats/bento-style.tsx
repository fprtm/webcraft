import type { BlockComponentProps } from '../shared';
import type { StatsData } from './types';

function formatStat(value: number): string {
  return value.toLocaleString('id-ID');
}

/**
 * Bento layout: first stat spans 2 columns / 2 rows, others fit around.
 * Visually striking for "about us" pages.
 */
export function StatsBentoStyle({ data }: BlockComponentProps<StatsData>) {
  if (!data || data.items.length === 0) return null;
  const [first, ...rest] = data.items;
  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        {data.heading ? (
          <h2 className="mb-10 text-center text-2xl font-bold md:text-3xl">{data.heading}</h2>
        ) : null}
        <div className="mx-auto grid max-w-5xl auto-rows-fr gap-4 md:grid-cols-3">
          {first ? (
            <div className="rounded-2xl bg-primary p-8 text-primary-foreground md:col-span-2 md:row-span-2">
              <div className="text-5xl font-bold md:text-7xl">
                {formatStat(first.value)}
                {first.suffix ?? ''}
              </div>
              <div className="mt-3 text-base opacity-90">{first.label}</div>
            </div>
          ) : null}
          {rest.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <div className="text-3xl font-bold text-primary">
                {formatStat(stat.value)}
                {stat.suffix ?? ''}
              </div>
              <div className="mt-2 text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

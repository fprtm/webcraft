import type { Service } from '@webcraft/types';

export function FeaturesHeader({
  heading,
  subheading,
}: {
  heading?: string;
  subheading?: string;
}) {
  if (!heading && !subheading) return null;
  return (
    <div className="mx-auto max-w-2xl text-center">
      {heading ? (
        <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {heading}
        </h2>
      ) : null}
      {subheading ? (
        <p className="mt-4 text-base leading-7 text-muted-foreground">
          {subheading}
        </p>
      ) : null}
    </div>
  );
}

export function isService(item: Service): item is Service {
  return Boolean(item.slug);
}

import { Star } from 'lucide-react';

export function TestimonialStars({ rating }: { rating?: number }) {
  if (!rating) return null;
  return (
    <div className="flex gap-0.5" aria-label={`${rating} dari 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < rating ? 'fill-primary text-primary' : 'text-muted-foreground/30'
          }`}
          aria-hidden
        />
      ))}
    </div>
  );
}

export function TestimonialsHeader({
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
        <p className="mt-3 text-base leading-7 text-muted-foreground">{subheading}</p>
      ) : null}
    </div>
  );
}

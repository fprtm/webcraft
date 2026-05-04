import Image from 'next/image';
import type { BlockComponentProps } from '../shared';
import type { TeamData } from './types';

export function TeamHeader({
  heading,
  subheading,
}: {
  heading?: string | undefined;
  subheading?: string | undefined;
}) {
  if (!heading && !subheading) return null;
  return (
    <header className="mx-auto mb-12 max-w-2xl text-center">
      {heading ? (
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{heading}</h2>
      ) : null}
      {subheading ? <p className="text-muted-foreground mt-3 text-base">{subheading}</p> : null}
    </header>
  );
}

export function TeamGridPhotos({ data }: BlockComponentProps<TeamData>) {
  if (!data || data.items.length === 0) return null;
  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        <TeamHeader heading={data.heading} subheading={data.subheading} />
        <ul className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {data.items.map((member) => (
            <li key={member.name} className="text-center">
              {member.photo ? (
                <div className="bg-muted relative mx-auto h-40 w-40 overflow-hidden rounded-full">
                  <Image
                    src={member.photo}
                    alt={member.photoAlt ?? `${member.name} — ${member.role}`}
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="bg-muted mx-auto h-40 w-40 rounded-full" aria-hidden="true" />
              )}
              <div className="mt-4 text-base font-semibold">{member.name}</div>
              <div className="text-muted-foreground text-sm">{member.role}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

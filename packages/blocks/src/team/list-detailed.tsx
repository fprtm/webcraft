import Image from 'next/image';
import type { BlockComponentProps } from '../shared';
import { TeamHeader } from './grid-photos';
import type { TeamData } from './types';

export function TeamListDetailed({ data }: BlockComponentProps<TeamData>) {
  if (!data || data.items.length === 0) return null;
  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        <TeamHeader heading={data.heading} subheading={data.subheading} />
        <ul className="mx-auto max-w-4xl space-y-10">
          {data.items.map((member) => (
            <li key={member.name} className="grid gap-6 md:grid-cols-[200px_1fr] md:gap-8">
              {member.photo ? (
                <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
                  <Image
                    src={member.photo}
                    alt={member.name}
                    fill
                    sizes="200px"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="aspect-square rounded-lg bg-muted" aria-hidden="true" />
              )}
              <div>
                <h3 className="text-xl font-bold">{member.name}</h3>
                <p className="text-sm text-primary">{member.role}</p>
                {member.bio ? (
                  <p className="mt-3 text-muted-foreground">{member.bio}</p>
                ) : null}
                {member.credentials && member.credentials.length > 0 ? (
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {member.credentials.map((c) => (
                      <li
                        key={c}
                        className="rounded-full border border-border bg-muted/30 px-3 py-1 text-xs"
                      >
                        {c}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

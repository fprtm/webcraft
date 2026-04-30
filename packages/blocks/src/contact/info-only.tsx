import type { BlockComponentProps } from '../shared';
import { ContactInfoBlock } from './contact-info';
import type { ContactData } from './types';

export function ContactInfoOnly({ site, data }: BlockComponentProps<ContactData>) {
  return (
    <section className="px-6 py-20 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-2xl">
        {data?.heading ? (
          <h2 className="text-balance text-center text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {data.heading}
          </h2>
        ) : null}
        {data?.subheading ? (
          <p className="mt-3 text-center text-base leading-7 text-muted-foreground">
            {data.subheading}
          </p>
        ) : null}
        <div className="mx-auto mt-10 max-w-md">
          <ContactInfoBlock site={site} />
        </div>
      </div>
    </section>
  );
}

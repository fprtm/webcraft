import type { BlockComponentProps } from '../shared';
import { ContactForm } from './contact-form';
import { ContactInfoBlock } from './contact-info';
import type { ContactData } from './types';

export function ContactFormWithInfo({
  site,
  data,
}: BlockComponentProps<ContactData>) {
  return (
    <section className="px-6 py-20 sm:py-24 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <div>
          {data?.heading ? (
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {data.heading}
            </h2>
          ) : null}
          {data?.subheading ? (
            <p className="mt-3 text-base leading-7 text-muted-foreground">
              {data.subheading}
            </p>
          ) : null}
          <div className="mt-8">
            <ContactInfoBlock site={site} />
          </div>
        </div>
        <ContactForm
          action={data?.formAction ?? '/api/contact'}
          submitLabel={data?.submitLabel ?? 'Kirim'}
          successMessage={
            data?.successMessage ??
            'Terima kasih, pesan Anda sudah kami terima. Kami akan menghubungi segera.'
          }
        />
      </div>
    </section>
  );
}

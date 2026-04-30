import type { BlockComponentProps } from '../shared';
import { ContactForm } from './contact-form';
import type { ContactData } from './types';

export function ContactFormElevated({
  data,
}: BlockComponentProps<ContactData>) {
  return (
    <section className="bg-muted/30 px-6 py-20 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-xl">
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
        <div className="mt-10 rounded-2xl border border-border bg-background p-6 shadow-sm sm:p-8">
          <ContactForm
            action={data?.formAction ?? '/api/contact'}
            submitLabel={data?.submitLabel ?? 'Kirim'}
            successMessage={
              data?.successMessage ??
              'Terima kasih, pesan Anda sudah kami terima.'
            }
          />
        </div>
      </div>
    </section>
  );
}

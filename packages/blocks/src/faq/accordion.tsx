import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@webcraft/ui/accordion';
import type { BlockComponentProps } from '../shared';
import type { FaqBlockData } from './types';

export function FaqAccordion({ data }: BlockComponentProps<FaqBlockData>) {
  if (!data?.items?.length) return null;
  return (
    <section className="px-6 py-20 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-3xl">
        {data.heading ? (
          <h2 className="text-balance text-center text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {data.heading}
          </h2>
        ) : null}
        {data.subheading ? (
          <p className="mt-3 text-center text-base leading-7 text-muted-foreground">
            {data.subheading}
          </p>
        ) : null}
        <Accordion type="single" collapsible className="mt-10">
          {data.items.map((faq, idx) => (
            <AccordionItem key={faq.question} value={`faq-${idx}`}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

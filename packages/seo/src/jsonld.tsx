import type { Faq, Service, Product, SiteConfig, Testimonial } from '@webcraft/types';
import {
  type ArticleSchemaInput,
  type EventSchemaInput,
  type PersonInput,
  articleSchema,
  breadcrumbSchema,
  eventSchema,
  faqSchema,
  localBusinessSchema,
  personSchema,
  productSchema,
  reviewSchema,
  serviceSchema,
} from './schema';

/**
 * Escape JSON-LD payload for safe inclusion in `<script>`.
 *
 * `JSON.stringify` does NOT escape `<`, `>`, `&`, or LINE/PARAGRAPH SEPARATOR
 * (U+2028 / U+2029). Without escaping, a Faq answer or testimonial body
 * containing `</script><script>fetch(...)</script>` becomes XSS. We swap the
 * dangerous sequences to `\uXXXX` form which JSON parsers handle transparently.
 *
 * Reference: OWASP JSON output encoding rules.
 */
const LINE_SEPARATOR = ' ';
const PARAGRAPH_SEPARATOR = ' ';
const LS_RE = new RegExp(LINE_SEPARATOR, 'g');
const PS_RE = new RegExp(PARAGRAPH_SEPARATOR, 'g');

function escapeJsonLd(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(LS_RE, '\\u2028')
    .replace(PS_RE, '\\u2029');
}

/**
 * Render a JSON-LD payload as a `<script type="application/ld+json">`.
 * Plain helper used by every typed wrapper below.
 */
function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: escapeJsonLd(data) }} />
  );
}

// ─── Typed wrappers ─────────────────────────────────────────────────────────

export function LocalBusinessJsonLd({ site }: { site: SiteConfig }) {
  return <JsonLdScript data={localBusinessSchema(site)} />;
}

export function FaqPageJsonLd({ faqs }: { faqs: Faq[] }) {
  if (!faqs.length) return null;
  return <JsonLdScript data={faqSchema(faqs)} />;
}

export function BreadcrumbJsonLd({ items }: { items: Array<{ name: string; url: string }> }) {
  if (!items.length) return null;
  return <JsonLdScript data={breadcrumbSchema(items)} />;
}

export function ServiceJsonLd({ site, service }: { site: SiteConfig; service: Service }) {
  return <JsonLdScript data={serviceSchema(site, service)} />;
}

export function ProductJsonLd({ site, product }: { site: SiteConfig; product: Product }) {
  return <JsonLdScript data={productSchema(site, product)} />;
}

export function ReviewJsonLd({
  site,
  testimonials,
}: {
  site: SiteConfig;
  testimonials: Testimonial[];
}) {
  if (!testimonials.length) return null;
  return <JsonLdScript data={reviewSchema(site, testimonials)} />;
}

export function EventJsonLd({ site, event }: { site: SiteConfig; event: EventSchemaInput }) {
  return <JsonLdScript data={eventSchema(site, event)} />;
}

export function ArticleJsonLd({
  site,
  article,
}: {
  site: SiteConfig;
  article: ArticleSchemaInput;
}) {
  return <JsonLdScript data={articleSchema(site, article)} />;
}

export function PersonJsonLd({ site, person }: { site: SiteConfig; person: PersonInput }) {
  return <JsonLdScript data={personSchema(site, person)} />;
}

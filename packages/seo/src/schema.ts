import type { Faq, Service, Product, Testimonial } from '@webcraft/types';
import type { SiteConfig } from '@webcraft/types';

/**
 * JSON-LD schema generators for AEO + traditional SEO.
 * Each function returns a plain object — render with:
 *   <script type="application/ld+json"
 *     dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
 */

const SCHEMA_CONTEXT = 'https://schema.org';

function baseUrl(site: SiteConfig): string {
  return `https://${site.domain}`;
}

/** LocalBusiness / ProfessionalService / Restaurant / etc. — driven by site.seo.schemaType. */
export function localBusinessSchema(site: SiteConfig): Record<string, unknown> {
  const url = baseUrl(site);

  return {
    '@context': SCHEMA_CONTEXT,
    '@type': site.seo.schemaType,
    '@id': `${url}#business`,
    name: site.name,
    description: site.description,
    url,
    telephone: site.contact.phone,
    email: site.contact.email,
    image: `${url}${site.brand.logoLight}`,
    priceRange: site.seo.priceRange,
    paymentAccepted: site.seo.paymentAccepted.join(', '),
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.contact.address,
      addressLocality: site.contact.city,
      addressRegion: site.contact.province,
      postalCode: site.contact.postalCode,
      addressCountry: 'ID',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: site.contact.coordinates.lat,
      longitude: site.contact.coordinates.lng,
    },
    openingHoursSpecification: site.contact.operationalHours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.day,
      description: h.hours,
    })),
    sameAs: [
      site.social.instagram,
      site.social.facebook,
      site.social.tiktok,
      site.social.youtube,
      site.social.linkedin,
      site.social.googleBusinessProfileUrl,
    ].filter(Boolean),
  };
}

interface BreadcrumbItem {
  name: string;
  url: string;
}

export function breadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@context': SCHEMA_CONTEXT,
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function faqSchema(faqs: Faq[]): Record<string, unknown> {
  return {
    '@context': SCHEMA_CONTEXT,
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };
}

export function serviceSchema(site: SiteConfig, service: Service): Record<string, unknown> {
  return {
    '@context': SCHEMA_CONTEXT,
    '@type': 'Service',
    name: service.name,
    description: service.description,
    provider: { '@id': `${baseUrl(site)}#business` },
    areaServed: { '@type': 'City', name: site.contact.city },
    ...(service.price && {
      offers: {
        '@type': 'Offer',
        price: service.price,
        priceCurrency: 'IDR',
      },
    }),
  };
}

export function productSchema(site: SiteConfig, product: Product): Record<string, unknown> {
  return {
    '@context': SCHEMA_CONTEXT,
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.images,
    brand: { '@type': 'Brand', name: site.name },
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'IDR',
      availability:
        product.inStock === false ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
    },
  };
}

export function reviewSchema(
  site: SiteConfig,
  testimonials: Testimonial[],
): Record<string, unknown> {
  return {
    '@context': SCHEMA_CONTEXT,
    '@type': 'Organization',
    '@id': `${baseUrl(site)}#business`,
    review: testimonials.map((t) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: t.name },
      reviewRating: {
        '@type': 'Rating',
        ratingValue: t.rating ?? 5,
        bestRating: 5,
      },
      reviewBody: t.text,
      ...(t.date && { datePublished: t.date }),
    })),
    aggregateRating: testimonials.length
      ? {
          '@type': 'AggregateRating',
          ratingValue: (
            testimonials.reduce((sum, t) => sum + (t.rating ?? 5), 0) / testimonials.length
          ).toFixed(1),
          reviewCount: testimonials.length,
        }
      : undefined,
  };
}

export interface EventSchemaInput {
  name: string;
  description?: string;
  startDate: string;
  endDate?: string;
  /** "OfflineEventAttendanceMode" | "OnlineEventAttendanceMode" | "MixedEventAttendanceMode" */
  attendanceMode?: 'Offline' | 'Online' | 'Mixed';
  locationName?: string;
  locationAddress?: string;
  url?: string;
  price?: number;
  image?: string;
}

/** Event schema for wedding/course/workshop pages. */
export function eventSchema(site: SiteConfig, event: EventSchemaInput): Record<string, unknown> {
  return {
    '@context': SCHEMA_CONTEXT,
    '@type': 'Event',
    name: event.name,
    description: event.description,
    startDate: event.startDate,
    ...(event.endDate && { endDate: event.endDate }),
    eventAttendanceMode: `https://schema.org/${event.attendanceMode ?? 'Offline'}EventAttendanceMode`,
    eventStatus: 'https://schema.org/EventScheduled',
    organizer: {
      '@type': 'Organization',
      name: site.name,
      url: baseUrl(site),
    },
    ...(event.locationName && {
      location: {
        '@type': 'Place',
        name: event.locationName,
        address: event.locationAddress ?? `${site.contact.address}, ${site.contact.city}`,
      },
    }),
    ...(event.image && { image: event.image }),
    ...(event.url && { url: event.url }),
    ...(typeof event.price === 'number' && {
      offers: {
        '@type': 'Offer',
        price: event.price,
        priceCurrency: 'IDR',
        availability: 'https://schema.org/InStock',
      },
    }),
  };
}

// ─── Person + Credential (YMYL: medical, legal, financial) ──────────────────
export interface CredentialInput {
  /** e.g. "Dokter Spesialis Kulit", "STR No. 1234567" */
  name: string;
  /** e.g. "Universitas Indonesia" */
  recognizedBy?: string;
  /** ISO date when issued. */
  dateIssued?: string;
  /** Type, e.g. "license", "degree", "certification" */
  credentialCategory?: string;
}

export interface PersonInput {
  name: string;
  /** Job title, e.g. "Dokter Spesialis Kulit & Kelamin". */
  jobTitle?: string;
  description?: string;
  image?: string;
  /** Profile page URL relative to site root, e.g. "/tim/dr-andi". */
  url?: string;
  /** Credentials, used as `hasCredential`. Drives YMYL E-E-A-T signals. */
  credentials?: CredentialInput[];
  sameAs?: string[];
}

/**
 * Person schema with EducationalOccupationalCredential — required for YMYL
 * niches (medical, legal, financial) so search engines can verify expertise.
 *
 * See PRD BAB 3.5 author/expertise signals.
 */
export function personSchema(site: SiteConfig, person: PersonInput): Record<string, unknown> {
  return {
    '@context': SCHEMA_CONTEXT,
    '@type': 'Person',
    name: person.name,
    ...(person.jobTitle && { jobTitle: person.jobTitle }),
    ...(person.description && { description: person.description }),
    ...(person.image && { image: person.image }),
    ...(person.url && { url: `${baseUrl(site)}${person.url}` }),
    worksFor: { '@id': `${baseUrl(site)}#business` },
    ...(person.credentials &&
      person.credentials.length > 0 && {
        hasCredential: person.credentials.map((c) => ({
          '@type': 'EducationalOccupationalCredential',
          name: c.name,
          ...(c.recognizedBy && {
            recognizedBy: { '@type': 'Organization', name: c.recognizedBy },
          }),
          ...(c.dateIssued && { dateCreated: c.dateIssued }),
          ...(c.credentialCategory && { credentialCategory: c.credentialCategory }),
        })),
      }),
    ...(person.sameAs && person.sameAs.length > 0 && { sameAs: person.sameAs }),
  };
}

export interface ArticleSchemaInput {
  title: string;
  description?: string;
  slug: string;
  datePublished: string;
  dateModified?: string;
  authorName?: string;
  image?: string;
}

/** Article/BlogPosting schema for blog detail pages. */
export function articleSchema(
  site: SiteConfig,
  article: ArticleSchemaInput,
): Record<string, unknown> {
  const url = `${baseUrl(site)}/blog/${article.slug}`;
  return {
    '@context': SCHEMA_CONTEXT,
    '@type': 'BlogPosting',
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    headline: article.title,
    description: article.description,
    datePublished: article.datePublished,
    dateModified: article.dateModified ?? article.datePublished,
    author: {
      '@type': 'Person',
      name: article.authorName ?? site.name,
    },
    publisher: {
      '@type': 'Organization',
      name: site.name,
      logo: { '@type': 'ImageObject', url: `${baseUrl(site)}${site.brand.logoLight}` },
    },
    ...(article.image && { image: article.image }),
    url,
  };
}

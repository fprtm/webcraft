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

export function serviceSchema(
  site: SiteConfig,
  service: Service
): Record<string, unknown> {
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

export function productSchema(
  site: SiteConfig,
  product: Product
): Record<string, unknown> {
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
        product.inStock === false
          ? 'https://schema.org/OutOfStock'
          : 'https://schema.org/InStock',
    },
  };
}

export function reviewSchema(
  site: SiteConfig,
  testimonials: Testimonial[]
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
            testimonials.reduce((sum, t) => sum + (t.rating ?? 5), 0) /
            testimonials.length
          ).toFixed(1),
          reviewCount: testimonials.length,
        }
      : undefined,
  };
}

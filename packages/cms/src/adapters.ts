/**
 * Typed loaders that fetch CMS content and return values in the same shape
 * the existing block library expects (Service / Product / Faq / etc.).
 *
 * This is the boundary between the CMS schema (Sanity-flavoured GROQ
 * queries) and the rest of WebCraft (`@webcraft/types` content types).
 * Pages call these loaders the same way they currently import
 * `content/data/*.ts` — drop-in replacement.
 */
import type { Faq, Product, Service, TeamMember, Testimonial } from '@webcraft/types';
import { getSanityClient } from './sanity';

// ─── GROQ queries ───────────────────────────────────────────────────────────
const SERVICES_QUERY = `*[_type == "service"] | order(name asc) {
  "slug": slug.current,
  name,
  description,
  longDescription,
  price,
  priceLabel,
  "image": image.asset->url,
  imageAlt,
  category,
  icon
}`;

const PRODUCTS_QUERY = `*[_type == "product"] | order(name asc) {
  "slug": slug.current,
  name,
  description,
  price,
  compareAtPrice,
  "images": images[].asset->url,
  inStock,
  category,
  tags
}`;

const TESTIMONIALS_QUERY = `*[_type == "testimonial"] | order(date desc) {
  name,
  role,
  text,
  rating,
  "avatar": avatar.asset->url,
  date
}`;

const FAQS_QUERY = `*[_type == "faq"] | order(_createdAt asc) {
  question,
  answer,
  category
}`;

const TEAM_QUERY = `*[_type == "teamMember"] | order(_createdAt asc) {
  name,
  role,
  bio,
  "photo": photo.asset->url,
  photoAlt,
  credentials
}`;

const BLOG_POSTS_QUERY = `*[_type == "blogPost"] | order(date desc) {
  "slug": slug.current,
  title,
  description,
  "date": date,
  author,
  "image": image.asset->url,
  tags
}`;

const BLOG_POST_BY_SLUG_QUERY = `*[_type == "blogPost" && slug.current == $slug][0] {
  "slug": slug.current,
  title,
  description,
  "date": date,
  author,
  "image": image.asset->url,
  tags,
  body
}`;

// ─── Loaders ────────────────────────────────────────────────────────────────

export async function fetchServices(): Promise<Service[]> {
  const client = getSanityClient();
  if (!client) return [];
  return client.fetch<Service[]>(SERVICES_QUERY);
}

export async function fetchProducts(): Promise<Product[]> {
  const client = getSanityClient();
  if (!client) return [];
  return client.fetch<Product[]>(PRODUCTS_QUERY);
}

export async function fetchTestimonials(): Promise<Testimonial[]> {
  const client = getSanityClient();
  if (!client) return [];
  return client.fetch<Testimonial[]>(TESTIMONIALS_QUERY);
}

export async function fetchFaqs(): Promise<Faq[]> {
  const client = getSanityClient();
  if (!client) return [];
  return client.fetch<Faq[]>(FAQS_QUERY);
}

export async function fetchTeam(): Promise<TeamMember[]> {
  const client = getSanityClient();
  if (!client) return [];
  return client.fetch<TeamMember[]>(TEAM_QUERY);
}

export interface SanityBlogPost {
  slug: string;
  title: string;
  description?: string;
  date: string;
  author?: string;
  image?: string;
  tags?: string[];
  /** Sanity Portable Text body. Render with @portabletext/react. */
  body?: unknown;
}

export async function fetchBlogPosts(): Promise<SanityBlogPost[]> {
  const client = getSanityClient();
  if (!client) return [];
  return client.fetch<SanityBlogPost[]>(BLOG_POSTS_QUERY);
}

export async function fetchBlogPostBySlug(slug: string): Promise<SanityBlogPost | null> {
  const client = getSanityClient();
  if (!client) return null;
  return client.fetch<SanityBlogPost | null>(BLOG_POST_BY_SLUG_QUERY, { slug });
}

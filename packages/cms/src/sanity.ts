import { createClient, type SanityClient } from '@sanity/client';

/**
 * Sanity read-only client. Used by Next server components to fetch
 * structured content authored in the Sanity Studio.
 *
 * Environment:
 *   NEXT_PUBLIC_SANITY_PROJECT_ID  — project ID from sanity.io/manage
 *   NEXT_PUBLIC_SANITY_DATASET     — typically "production"
 *   SANITY_API_TOKEN               — read token (server-only); only required
 *                                    for draft/preview access
 *
 * Public reads do NOT need a token; published content is world-readable.
 */

let cachedReadClient: SanityClient | null = null;

export function getSanityClient(): SanityClient | null {
  if (cachedReadClient) return cachedReadClient;

  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production';
  if (!projectId) return null;

  cachedReadClient = createClient({
    projectId,
    dataset,
    useCdn: true, // CDN cache; flip false when serving drafts/preview.
    apiVersion: '2024-10-01',
    perspective: 'published',
    ...(process.env.SANITY_API_TOKEN ? { token: process.env.SANITY_API_TOKEN } : {}),
  });

  return cachedReadClient;
}

export function isSanityEnabled(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID);
}

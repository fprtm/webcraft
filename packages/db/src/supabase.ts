import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { NewBooking, NewLead, NewPageView } from './schema';

/**
 * Server-side Supabase adapter. Never use these helpers in client components —
 * the service role key is only safe to call from API routes / server actions.
 *
 * Activate by setting:
 *   SUPABASE_URL=https://<project>.supabase.co
 *   SUPABASE_SERVICE_ROLE_KEY=<service-role-key>
 *
 * Setup SQL is in docs/supabase-setup.md.
 */

let cached: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (cached) return cached;

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    return null;
  }

  cached = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return cached;
}

/** True when SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY are configured. */
export function isSupabaseEnabled(): boolean {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}

// ─── Leads ──────────────────────────────────────────────────────────────────

export async function saveLead(
  lead: NewLead,
): Promise<{ ok: boolean; id?: string | undefined; error?: string | undefined }> {
  const client = getSupabaseClient();
  if (!client) return { ok: false, error: 'supabase_not_configured' };

  const { data, error } = await client
    .from('leads')
    .insert({ ...lead, status: 'new' })
    .select('id')
    .single();

  if (error) return { ok: false, error: error.message };
  return { ok: true, id: data?.id as string | undefined };
}

// ─── Bookings ───────────────────────────────────────────────────────────────

export async function saveBooking(
  booking: NewBooking,
): Promise<{ ok: boolean; id?: string | undefined; error?: string | undefined }> {
  const client = getSupabaseClient();
  if (!client) return { ok: false, error: 'supabase_not_configured' };

  const { data, error } = await client
    .from('bookings')
    .insert({ ...booking, status: 'pending' })
    .select('id')
    .single();

  if (error) return { ok: false, error: error.message };
  return { ok: true, id: data?.id as string | undefined };
}

// ─── Page views (server-side, anonymized) ───────────────────────────────────

export async function savePageView(view: NewPageView): Promise<void> {
  const client = getSupabaseClient();
  if (!client) return;
  // Fire-and-forget — never block the response on analytics persistence.
  await client.from('page_views').insert(view);
}

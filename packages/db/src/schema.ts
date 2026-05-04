/**
 * Database row shapes — match the SQL DDL in docs/supabase-setup.md.
 * Server-only types; never serialise into client bundles.
 */

export interface LeadRow {
  id: string;
  created_at: string;
  source: 'contact' | 'booking' | 'quote' | 'newsletter';
  name: string;
  email?: string | null;
  phone?: string | null;
  message?: string | null;
  /** Free-form payload (booking date/time, quote field values, etc.). */
  meta?: Record<string, unknown> | null;
  /** Marketing UTM captured client-side. */
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
  /** Internal status — used by retainer team to track follow-ups. */
  status?: 'new' | 'contacted' | 'qualified' | 'won' | 'lost';
  notes?: string | null;
}

export interface BookingRow {
  id: string;
  created_at: string;
  service_id: string;
  service_name?: string | null;
  scheduled_at: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string | null;
  notes?: string | null;
  status?: 'pending' | 'confirmed' | 'completed' | 'cancelled';
}

export interface PageViewRow {
  id: string;
  created_at: string;
  path: string;
  referrer?: string | null;
  user_agent?: string | null;
  /** Optional anonymized country code from CDN headers. */
  country?: string | null;
}

/** What you pass to `saveLead()` — id + created_at filled by Postgres. */
export type NewLead = Omit<LeadRow, 'id' | 'created_at' | 'status' | 'notes'>;
export type NewBooking = Omit<BookingRow, 'id' | 'created_at' | 'status'>;
export type NewPageView = Omit<PageViewRow, 'id' | 'created_at'>;

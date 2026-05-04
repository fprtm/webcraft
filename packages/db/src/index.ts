export {
  getSupabaseClient,
  isSupabaseEnabled,
  saveBooking,
  saveLead,
  savePageView,
} from './supabase';
export type { BookingRow, LeadRow, NewBooking, NewLead, NewPageView, PageViewRow } from './schema';

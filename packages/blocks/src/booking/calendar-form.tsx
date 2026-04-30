'use client';

import { useState } from 'react';
import { Button } from '@webcraft/ui/button';
import { Calendar } from 'lucide-react';
import type { BlockComponentProps } from '../shared';
import type { BookingData } from './types';

/**
 * Calendar booking widget. Renders an HTML `<input type="date">` (native
 * date picker) plus a service select and contact fields. Works without any
 * external date library; modern browsers ship a fully accessible picker.
 */
export function BookingCalendarForm({ data }: BlockComponentProps<BookingData>) {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const action = data?.formAction ?? '/api/booking';
  const today = new Date().toISOString().slice(0, 10);

  if (!data || data.services.length === 0) return null;

  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto mb-10 max-w-2xl text-center">
          {data.heading ? (
            <h2 className="text-3xl font-bold md:text-4xl">{data.heading}</h2>
          ) : null}
          {data.subheading ? (
            <p className="mt-3 text-muted-foreground">{data.subheading}</p>
          ) : null}
        </header>
        <form
          action={action}
          method="post"
          onSubmit={() => {
            setSubmitting(true);
            // Allow native form post to proceed, but reflect optimistic UI.
            setTimeout(() => setDone(true), 300);
          }}
          className="mx-auto grid max-w-2xl gap-4 rounded-2xl border border-border bg-card p-6"
        >
          <div className="grid gap-1.5">
            <label htmlFor="booking-service" className="text-sm font-medium">
              Layanan
            </label>
            <select
              id="booking-service"
              name="serviceId"
              required
              className="rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              {data.services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                  {s.durationMinutes ? ` (${s.durationMinutes} mnt)` : ''}
                </option>
              ))}
            </select>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="grid gap-1.5">
              <label htmlFor="booking-date" className="text-sm font-medium">
                Tanggal
              </label>
              <input
                id="booking-date"
                name="date"
                type="date"
                min={today}
                required
                className="rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
            </div>
            <div className="grid gap-1.5">
              <label htmlFor="booking-time" className="text-sm font-medium">
                Jam
              </label>
              <input
                id="booking-time"
                name="time"
                type="time"
                required
                className="rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="grid gap-1.5">
              <label htmlFor="booking-name" className="text-sm font-medium">
                Nama
              </label>
              <input
                id="booking-name"
                name="name"
                required
                className="rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
            </div>
            <div className="grid gap-1.5">
              <label htmlFor="booking-phone" className="text-sm font-medium">
                No. WhatsApp
              </label>
              <input
                id="booking-phone"
                name="phone"
                type="tel"
                required
                className="rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
            </div>
          </div>
          <div className="grid gap-1.5">
            <label htmlFor="booking-notes" className="text-sm font-medium">
              Catatan (opsional)
            </label>
            <textarea
              id="booking-notes"
              name="notes"
              rows={3}
              className="rounded-md border border-input bg-background px-3 py-2 text-sm"
            />
          </div>
          <Button type="submit" disabled={submitting} className="mt-2">
            <Calendar className="mr-2 h-4 w-4" />
            {done ? 'Terkirim' : submitting ? 'Mengirim…' : 'Booking Sekarang'}
          </Button>
        </form>
      </div>
    </section>
  );
}

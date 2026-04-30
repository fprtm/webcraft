'use client';

import { useState } from 'react';
import { Button } from '@webcraft/ui/button';
import type { BlockComponentProps } from '../shared';
import type { BookingData } from './types';

/**
 * Compact inline booking widget. Shows preset time slot pills (if provided),
 * a service select, and inline name/phone — best for hero or sidebar slots.
 */
export function BookingInlineForm({ data }: BlockComponentProps<BookingData>) {
  const [slot, setSlot] = useState<string | null>(null);
  if (!data || data.services.length === 0) return null;
  const action = data?.formAction ?? '/api/booking';

  return (
    <section className="bg-muted py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card p-6 shadow-sm">
          {data.heading ? (
            <h2 className="text-xl font-bold md:text-2xl">{data.heading}</h2>
          ) : null}
          {data.subheading ? (
            <p className="mt-1 text-sm text-muted-foreground">{data.subheading}</p>
          ) : null}
          <form action={action} method="post" className="mt-6 grid gap-4">
            {data.timeSlots && data.timeSlots.length > 0 ? (
              <fieldset className="grid gap-2">
                <legend className="text-sm font-medium">Pilih jam</legend>
                <div className="flex flex-wrap gap-2">
                  {data.timeSlots.map((t) => (
                    <label
                      key={t}
                      className={`cursor-pointer rounded-full border px-3 py-1 text-sm transition ${
                        slot === t
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-background hover:border-primary/50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="time"
                        value={t}
                        className="sr-only"
                        onChange={() => setSlot(t)}
                        required
                      />
                      {t}
                    </label>
                  ))}
                </div>
              </fieldset>
            ) : null}
            <div className="grid gap-4 md:grid-cols-3">
              <select
                name="serviceId"
                required
                aria-label="Layanan"
                className="rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                {data.services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
              <input
                name="name"
                placeholder="Nama"
                required
                className="rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
              <input
                name="phone"
                type="tel"
                placeholder="No. WhatsApp"
                required
                className="rounded-md border border-input bg-background px-3 py-2 text-sm"
              />
            </div>
            <Button type="submit" className="md:w-fit md:justify-self-end">
              Pesan Sekarang
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}

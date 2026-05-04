'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@webcraft/ui/button';
import { Calendar } from 'lucide-react';
import type { BlockComponentProps } from '../shared';
import type { BookingData } from './types';

const schema = z.object({
  serviceId: z.string().min(1, 'Pilih layanan'),
  date: z.string().min(1, 'Pilih tanggal'),
  time: z.string().min(1, 'Pilih jam'),
  name: z.string().min(2, 'Nama minimal 2 karakter'),
  phone: z.string().min(8, 'Nomor WhatsApp tidak valid'),
  notes: z.string().optional(),
  /** Honeypot — hidden from humans, bots fill it. */
  website: z.string().max(0).optional(),
});

type FormValues = z.infer<typeof schema>;

export function BookingCalendarForm({ data }: BlockComponentProps<BookingData>) {
  const action = data?.formAction ?? '/api/booking';
  // `today` rendered server-side would freeze at build for SSG. Defer to client.
  const [today, setToday] = useState('');
  useEffect(() => {
    setToday(new Date().toISOString().slice(0, 10));
  }, []);

  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  if (!data || data.services.length === 0) return null;

  async function onSubmit(values: FormValues) {
    setServerError('');
    try {
      const res = await fetch(action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setSubmitted(true);
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Gagal mengirim');
    }
  }

  if (submitted) {
    return (
      <section className="bg-background py-20">
        <div className="container mx-auto px-4">
          <div className="border-border bg-card mx-auto max-w-2xl rounded-2xl border p-8 text-center">
            <Calendar className="text-primary mx-auto mb-4 h-10 w-10" />
            <h3 className="text-xl font-bold">Booking Diterima!</h3>
            <p className="text-muted-foreground mt-2">
              Tim kami akan menghubungi Anda dalam waktu 1×24 jam.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto mb-10 max-w-2xl text-center">
          {data.heading ? <h2 className="text-3xl font-bold md:text-4xl">{data.heading}</h2> : null}
          {data.subheading ? <p className="text-muted-foreground mt-3">{data.subheading}</p> : null}
        </header>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="border-border bg-card mx-auto grid max-w-2xl gap-4 rounded-2xl border p-6"
          noValidate
        >
          {/* Honeypot — visually hidden, ARIA hidden, autocomplete off so password managers don't fill it. */}
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="sr-only"
            {...register('website')}
          />
          <div className="grid gap-1.5">
            <label htmlFor="booking-service" className="text-sm font-medium">
              Layanan
            </label>
            <select
              id="booking-service"
              aria-invalid={!!errors.serviceId}
              className="border-input bg-background rounded-md border px-3 py-2 text-sm"
              {...register('serviceId')}
            >
              <option value="">— Pilih layanan —</option>
              {data.services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                  {s.durationMinutes ? ` (${s.durationMinutes} mnt)` : ''}
                </option>
              ))}
            </select>
            {errors.serviceId ? (
              <p className="text-destructive text-xs" role="alert">
                {errors.serviceId.message}
              </p>
            ) : null}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="grid gap-1.5">
              <label htmlFor="booking-date" className="text-sm font-medium">
                Tanggal
              </label>
              <input
                id="booking-date"
                type="date"
                min={today}
                aria-invalid={!!errors.date}
                className="border-input bg-background rounded-md border px-3 py-2 text-sm"
                {...register('date')}
              />
              {errors.date ? (
                <p className="text-destructive text-xs" role="alert">
                  {errors.date.message}
                </p>
              ) : null}
            </div>
            <div className="grid gap-1.5">
              <label htmlFor="booking-time" className="text-sm font-medium">
                Jam
              </label>
              <input
                id="booking-time"
                type="time"
                aria-invalid={!!errors.time}
                className="border-input bg-background rounded-md border px-3 py-2 text-sm"
                {...register('time')}
              />
              {errors.time ? (
                <p className="text-destructive text-xs" role="alert">
                  {errors.time.message}
                </p>
              ) : null}
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="grid gap-1.5">
              <label htmlFor="booking-name" className="text-sm font-medium">
                Nama
              </label>
              <input
                id="booking-name"
                aria-invalid={!!errors.name}
                className="border-input bg-background rounded-md border px-3 py-2 text-sm"
                {...register('name')}
              />
              {errors.name ? (
                <p className="text-destructive text-xs" role="alert">
                  {errors.name.message}
                </p>
              ) : null}
            </div>
            <div className="grid gap-1.5">
              <label htmlFor="booking-phone" className="text-sm font-medium">
                No. WhatsApp
              </label>
              <input
                id="booking-phone"
                type="tel"
                aria-invalid={!!errors.phone}
                className="border-input bg-background rounded-md border px-3 py-2 text-sm"
                {...register('phone')}
              />
              {errors.phone ? (
                <p className="text-destructive text-xs" role="alert">
                  {errors.phone.message}
                </p>
              ) : null}
            </div>
          </div>
          <div className="grid gap-1.5">
            <label htmlFor="booking-notes" className="text-sm font-medium">
              Catatan (opsional)
            </label>
            <textarea
              id="booking-notes"
              rows={3}
              className="border-input bg-background rounded-md border px-3 py-2 text-sm"
              {...register('notes')}
            />
          </div>
          <Button type="submit" disabled={isSubmitting} className="mt-2">
            <Calendar className="mr-2 h-4 w-4" />
            {isSubmitting ? 'Mengirim…' : 'Booking Sekarang'}
          </Button>
          {serverError ? (
            <p className="text-destructive text-sm" role="alert">
              {serverError}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}

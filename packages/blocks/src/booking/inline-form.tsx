'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@webcraft/ui/button';
import type { BlockComponentProps } from '../shared';
import type { BookingData } from './types';

const schema = z.object({
  serviceId: z.string().min(1, 'Pilih layanan'),
  time: z.string().optional(),
  name: z.string().min(2, 'Nama minimal 2 karakter'),
  phone: z.string().min(8, 'Nomor tidak valid'),
});

type FormValues = z.infer<typeof schema>;

export function BookingInlineForm({ data }: BlockComponentProps<BookingData>) {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const action = data?.formAction ?? '/api/booking';

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  if (!data || data.services.length === 0) return null;

  async function onSubmit(values: FormValues) {
    await fetch(action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...values, time: selectedSlot ?? values.time }),
    });
    setDone(true);
  }

  return (
    <section className="bg-muted py-16">
      <div className="container mx-auto px-4">
        <div className="border-border bg-card mx-auto max-w-3xl rounded-2xl border p-6 shadow-sm">
          {data.heading ? <h2 className="text-xl font-bold md:text-2xl">{data.heading}</h2> : null}
          {data.subheading ? (
            <p className="text-muted-foreground mt-1 text-sm">{data.subheading}</p>
          ) : null}
          {done ? (
            <p className="border-border bg-muted/30 mt-6 rounded-lg border p-4 text-sm">
              Terima kasih! Tim kami akan segera menghubungi Anda.
            </p>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-4" noValidate>
              {data.timeSlots && data.timeSlots.length > 0 ? (
                <fieldset className="grid gap-2">
                  <legend className="text-sm font-medium">Pilih jam</legend>
                  <div className="flex flex-wrap gap-2">
                    {data.timeSlots.map((t) => (
                      <label
                        key={t}
                        className={`cursor-pointer rounded-full border px-3 py-1 text-sm transition ${
                          selectedSlot === t
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border bg-background hover:border-primary/50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="time"
                          value={t}
                          className="sr-only"
                          onChange={() => {
                            setSelectedSlot(t);
                            setValue('time', t);
                          }}
                        />
                        {t}
                      </label>
                    ))}
                  </div>
                </fieldset>
              ) : null}
              <div className="grid gap-4 md:grid-cols-3">
                <div>
                  <select
                    aria-label="Layanan"
                    aria-invalid={!!errors.serviceId}
                    className="border-input bg-background w-full rounded-md border px-3 py-2 text-sm"
                    {...register('serviceId')}
                  >
                    <option value="">— Layanan —</option>
                    {data.services.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                  {errors.serviceId ? (
                    <p className="text-destructive mt-0.5 text-xs">{errors.serviceId.message}</p>
                  ) : null}
                </div>
                <div>
                  <input
                    placeholder="Nama"
                    aria-invalid={!!errors.name}
                    className="border-input bg-background w-full rounded-md border px-3 py-2 text-sm"
                    {...register('name')}
                  />
                  {errors.name ? (
                    <p className="text-destructive mt-0.5 text-xs">{errors.name.message}</p>
                  ) : null}
                </div>
                <div>
                  <input
                    type="tel"
                    placeholder="No. WhatsApp"
                    aria-invalid={!!errors.phone}
                    className="border-input bg-background w-full rounded-md border px-3 py-2 text-sm"
                    {...register('phone')}
                  />
                  {errors.phone ? (
                    <p className="text-destructive mt-0.5 text-xs">{errors.phone.message}</p>
                  ) : null}
                </div>
              </div>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="md:w-fit md:justify-self-end"
              >
                {isSubmitting ? 'Mengirim…' : 'Pesan Sekarang'}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@webcraft/ui/button';
import { Input } from '@webcraft/ui/input';

const schema = z.object({
  name: z.string().min(2, 'Nama minimal 2 karakter'),
  email: z.string().email('Format email tidak valid'),
  phone: z.string().optional(),
  message: z.string().min(10, 'Pesan minimal 10 karakter'),
  /** Honeypot — must stay empty. */
  website: z.string().max(0).optional(),
});

type FormValues = z.infer<typeof schema>;

export interface ContactFormProps {
  action: string;
  submitLabel: string;
  successMessage: string;
}

export function ContactForm({ action, submitLabel, successMessage }: ContactFormProps) {
  const [serverError, setServerError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    setServerError('');
    try {
      const res = await fetch(action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      reset();
      setSubmitted(true);
    } catch (err) {
      // Surface the error in-form; don't re-throw (RHF treats it as unhandled).
      setServerError(err instanceof Error ? err.message : 'Gagal mengirim');
    }
  }

  if (submitted) {
    return (
      <p className="border-border bg-muted/30 text-foreground rounded-lg border p-4 text-sm">
        {successMessage}
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {/* Honeypot — visually hidden, bots will fill in, humans won't. */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="sr-only"
        {...register('website')}
      />
      <div>
        <label className="text-foreground text-sm font-medium" htmlFor="contact-name">
          Nama
        </label>
        <Input
          id="contact-name"
          autoComplete="name"
          className="mt-1"
          aria-invalid={!!errors.name}
          {...register('name')}
        />
        {errors.name ? (
          <p className="text-destructive mt-1 text-xs" role="alert">
            {errors.name.message}
          </p>
        ) : null}
      </div>
      <div>
        <label className="text-foreground text-sm font-medium" htmlFor="contact-email">
          Email
        </label>
        <Input
          id="contact-email"
          type="email"
          autoComplete="email"
          className="mt-1"
          aria-invalid={!!errors.email}
          {...register('email')}
        />
        {errors.email ? (
          <p className="text-destructive mt-1 text-xs" role="alert">
            {errors.email.message}
          </p>
        ) : null}
      </div>
      <div>
        <label className="text-foreground text-sm font-medium" htmlFor="contact-phone">
          WhatsApp / Telepon
        </label>
        <Input
          id="contact-phone"
          type="tel"
          autoComplete="tel"
          className="mt-1"
          {...register('phone')}
        />
      </div>
      <div>
        <label className="text-foreground text-sm font-medium" htmlFor="contact-message">
          Pesan
        </label>
        <textarea
          id="contact-message"
          rows={4}
          aria-invalid={!!errors.message}
          className="border-border bg-background placeholder:text-muted-foreground focus-visible:ring-ring mt-1 flex w-full rounded-md border px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1"
          {...register('message')}
        />
        {errors.message ? (
          <p className="text-destructive mt-1 text-xs" role="alert">
            {errors.message.message}
          </p>
        ) : null}
      </div>
      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? 'Mengirim…' : submitLabel}
      </Button>
      {serverError ? (
        <p className="text-destructive text-sm" role="alert">
          {serverError}
        </p>
      ) : null}
    </form>
  );
}

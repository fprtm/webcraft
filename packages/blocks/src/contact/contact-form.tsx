'use client';

import { useState, type FormEvent } from 'react';
import { Button } from '@webcraft/ui/button';
import { Input } from '@webcraft/ui/input';

export interface ContactFormProps {
  action: string;
  submitLabel: string;
  successMessage: string;
}

type Status = 'idle' | 'sending' | 'success' | 'error';

export function ContactForm({ action, submitLabel, successMessage }: ContactFormProps) {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState<string>('');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');
    const form = e.currentTarget;
    const fd = new FormData(form);
    try {
      const res = await fetch(action, { method: 'POST', body: fd });
      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || `HTTP ${res.status}`);
      }
      setStatus('success');
      form.reset();
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Gagal mengirim');
    }
  }

  if (status === 'success') {
    return (
      <p className="rounded-lg border border-border bg-muted/30 p-4 text-sm text-foreground">
        {successMessage}
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div>
        <label className="text-sm font-medium text-foreground" htmlFor="contact-name">
          Nama
        </label>
        <Input
          id="contact-name"
          name="name"
          required
          autoComplete="name"
          className="mt-1"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-foreground" htmlFor="contact-email">
          Email
        </label>
        <Input
          id="contact-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="mt-1"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-foreground" htmlFor="contact-phone">
          WhatsApp / Telepon
        </label>
        <Input
          id="contact-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          className="mt-1"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-foreground" htmlFor="contact-message">
          Pesan
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={4}
          className="mt-1 flex w-full rounded-md border border-border bg-background px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        />
      </div>
      <Button type="submit" disabled={status === 'sending'} className="w-full">
        {status === 'sending' ? 'Mengirim…' : submitLabel}
      </Button>
      {status === 'error' ? (
        <p className="text-sm text-destructive" role="alert">
          {errorMsg}
        </p>
      ) : null}
    </form>
  );
}

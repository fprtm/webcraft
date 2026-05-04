'use client';

import { useState } from 'react';
import { Button } from '@webcraft/ui/button';
import { Input } from '@webcraft/ui/input';
import { Calculator } from 'lucide-react';
import type { BlockComponentProps } from '../shared';
import type { QuoteBuilderData } from './types';

export function QuoteBuilderInstantEstimate({ data }: BlockComponentProps<QuoteBuilderData>) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const action = data?.formAction ?? '/api/contact';

  if (!data || data.fields.length === 0) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError('');
    setSubmitting(true);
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
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="bg-muted/20 py-20">
      <div className="container mx-auto px-4">
        <div className="border-border bg-card mx-auto max-w-2xl rounded-2xl border shadow-sm">
          <div className="border-border border-b px-8 py-6">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 flex h-10 w-10 items-center justify-center rounded-full">
                <Calculator className="text-primary h-5 w-5" />
              </div>
              <div>
                {data.heading ? <h2 className="text-xl font-bold">{data.heading}</h2> : null}
                {data.subheading ? (
                  <p className="text-muted-foreground text-sm">{data.subheading}</p>
                ) : null}
              </div>
            </div>
          </div>
          <div className="px-8 py-6">
            {submitted ? (
              <div className="py-6 text-center">
                <Calculator className="text-primary mx-auto mb-4 h-8 w-8" />
                <p className="font-semibold">
                  {data.successMessage ?? 'Estimasi akan kami kirim dalam 1×24 jam!'}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {data.fields.map((field) => (
                  <div key={field.name} className="grid gap-1.5 sm:grid-cols-[1fr_1.5fr]">
                    <label
                      htmlFor={`ie-${field.name}`}
                      className="flex items-center text-sm font-medium"
                    >
                      {field.label}
                    </label>
                    {field.type === 'select' && field.options ? (
                      <select
                        id={`ie-${field.name}`}
                        value={values[field.name] ?? ''}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                        }
                        className="border-input bg-background rounded-md border px-3 py-2 text-sm"
                        required={field.required}
                      >
                        <option value="">— Pilih —</option>
                        {field.options.map((o) => (
                          <option key={o} value={o}>
                            {o}
                          </option>
                        ))}
                      </select>
                    ) : field.type === 'textarea' ? (
                      <textarea
                        id={`ie-${field.name}`}
                        rows={3}
                        placeholder={field.placeholder}
                        value={values[field.name] ?? ''}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                        }
                        className="border-input bg-background rounded-md border px-3 py-2 text-sm"
                        required={field.required}
                      />
                    ) : (
                      <Input
                        id={`ie-${field.name}`}
                        type={field.type}
                        placeholder={field.placeholder}
                        value={values[field.name] ?? ''}
                        onChange={(e) =>
                          setValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                        }
                        required={field.required}
                      />
                    )}
                  </div>
                ))}
                {data.disclaimer ? (
                  <p className="text-muted-foreground text-xs">{data.disclaimer}</p>
                ) : null}
                <Button type="submit" disabled={submitting} className="w-full sm:w-auto">
                  {submitting ? 'Mengirim…' : (data.submitLabel ?? 'Hitung Estimasi')}
                </Button>
                {serverError ? (
                  <p className="text-destructive text-sm" role="alert">
                    {serverError}
                  </p>
                ) : null}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

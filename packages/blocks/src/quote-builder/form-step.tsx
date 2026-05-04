'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@webcraft/ui/button';
import { Input } from '@webcraft/ui/input';
import { ChevronRight } from 'lucide-react';
import type { BlockComponentProps } from '../shared';
import type { QuoteBuilderData, QuoteField } from './types';

function buildSchema(fields: QuoteField[]) {
  const shape: Record<string, z.ZodTypeAny> = {};
  for (const f of fields) {
    let rule: z.ZodTypeAny = f.type === 'number' ? z.coerce.number() : z.string();
    if (!f.required) rule = (rule as z.ZodString).optional();
    else if (f.type !== 'number') rule = (rule as z.ZodString).min(1, `${f.label} wajib diisi`);
    shape[f.name] = rule;
  }
  return z.object(shape);
}

type AnyValues = Record<string, unknown>;

export function QuoteBuilderFormStep({ data }: BlockComponentProps<QuoteBuilderData>) {
  const [done, setDone] = useState(false);
  const [serverError, setServerError] = useState('');
  const action = data?.formAction ?? '/api/contact';

  // Schema is dynamic (depends on `data.fields`); we type form values
  // generically as `AnyValues` for ergonomic access. Resolver is cast to
  // satisfy RHF's stricter generic constraints — runtime behavior unchanged.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const schema: any = data ? buildSchema(data.fields) : z.object({});

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } = useForm<AnyValues>({ resolver: zodResolver(schema) as any });

  if (!data || data.fields.length === 0) return null;

  async function onSubmit(values: AnyValues) {
    setServerError('');
    try {
      const res = await fetch(action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setDone(true);
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Gagal mengirim');
    }
  }

  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto mb-12 max-w-xl text-center">
          {data.heading ? <h2 className="text-3xl font-bold md:text-4xl">{data.heading}</h2> : null}
          {data.subheading ? <p className="text-muted-foreground mt-3">{data.subheading}</p> : null}
        </header>
        <div className="border-border bg-card mx-auto max-w-xl rounded-2xl border p-8 shadow-sm">
          {done ? (
            <div className="py-8 text-center">
              <ChevronRight className="text-primary mx-auto mb-4 h-10 w-10" />
              <h3 className="text-xl font-bold">Permintaan Diterima!</h3>
              <p className="text-muted-foreground mt-2">
                {data.successMessage ?? 'Tim kami akan mengirimkan estimasi dalam 1×24 jam.'}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              {data.fields.map((field) => {
                const err = (errors as Record<string, { message?: string }>)[field.name];
                return (
                  <div key={field.name}>
                    <label htmlFor={`qb-${field.name}`} className="text-sm font-medium">
                      {field.label}
                      {field.required ? <span className="text-destructive ml-0.5">*</span> : null}
                    </label>
                    {field.type === 'select' && field.options ? (
                      <select
                        id={`qb-${field.name}`}
                        className="border-input bg-background mt-1 w-full rounded-md border px-3 py-2 text-sm"
                        {...register(field.name as never)}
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
                        id={`qb-${field.name}`}
                        rows={4}
                        placeholder={field.placeholder}
                        className="border-input bg-background mt-1 w-full rounded-md border px-3 py-2 text-sm"
                        {...register(field.name as never)}
                      />
                    ) : (
                      <Input
                        id={`qb-${field.name}`}
                        type={field.type}
                        placeholder={field.placeholder}
                        className="mt-1"
                        {...register(field.name as never)}
                      />
                    )}
                    {err ? (
                      <p className="text-destructive mt-0.5 text-xs" role="alert">
                        {err.message}
                      </p>
                    ) : null}
                  </div>
                );
              })}
              {data.disclaimer ? (
                <p className="text-muted-foreground text-xs">{data.disclaimer}</p>
              ) : null}
              <Button type="submit" disabled={isSubmitting} className="w-full">
                <ChevronRight className="mr-2 h-4 w-4" />
                {isSubmitting ? 'Mengirim…' : (data.submitLabel ?? 'Minta Penawaran')}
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
    </section>
  );
}

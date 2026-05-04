'use client';

import { useState } from 'react';
import { ChevronDown, BookOpen, Clock, CheckCircle2 } from 'lucide-react';
import { Button } from '@webcraft/ui/button';
import type { BlockComponentProps } from '../shared';
import { safeHref } from '../shared';
import type { CourseCurriculumData } from './types';

export function CourseCurriculumAccordionWithOutcomes({
  data,
}: BlockComponentProps<CourseCurriculumData>) {
  const [open, setOpen] = useState<number | null>(0);

  if (!data || data.modules.length === 0) return null;

  return (
    <section className="bg-muted/30 py-20">
      <div className="container mx-auto px-4">
        <header className="mx-auto mb-12 max-w-2xl text-center">
          {data.heading ? <h2 className="text-3xl font-bold md:text-4xl">{data.heading}</h2> : null}
          {data.subheading ? <p className="text-muted-foreground mt-3">{data.subheading}</p> : null}
          {(data.totalDuration ?? data.totalLessons) ? (
            <div className="text-muted-foreground mt-4 flex items-center justify-center gap-6 text-sm">
              {data.totalLessons ? (
                <span className="flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4" />
                  {data.totalLessons} pelajaran
                </span>
              ) : null}
              {data.totalDuration ? (
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  {data.totalDuration}
                </span>
              ) : null}
            </div>
          ) : null}
        </header>
        <div className="mx-auto max-w-3xl space-y-3">
          {data.modules.map((mod, i) => (
            <div
              key={i}
              className="border-border bg-card overflow-hidden rounded-xl border shadow-sm"
            >
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                aria-expanded={open === i}
              >
                <div className="flex items-center gap-3">
                  <span className="bg-primary/10 text-primary flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold">
                    {i + 1}
                  </span>
                  <span className="font-semibold">{mod.title}</span>
                </div>
                <div className="text-muted-foreground flex shrink-0 items-center gap-3 text-xs">
                  {mod.duration ? <span>{mod.duration}</span> : null}
                  <span>{mod.lessons.length} pelajaran</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${open === i ? 'rotate-180' : ''}`}
                  />
                </div>
              </button>
              {open === i ? (
                <div className="border-border border-t px-6 pb-5 pt-4">
                  <ul className="space-y-2">
                    {mod.lessons.map((lesson, j) => (
                      <li key={j} className="text-muted-foreground flex items-center gap-2 text-sm">
                        <CheckCircle2 className="text-primary/60 h-4 w-4 shrink-0" />
                        {lesson}
                      </li>
                    ))}
                  </ul>
                  {mod.outcomes && mod.outcomes.length > 0 ? (
                    <div className="bg-primary/5 mt-4 rounded-lg p-4">
                      <p className="text-primary text-xs font-semibold">Yang akan kamu kuasai:</p>
                      <ul className="mt-2 space-y-1">
                        {mod.outcomes.map((o, k) => (
                          <li key={k} className="text-muted-foreground text-xs">
                            → {o}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>
          ))}
        </div>
        {data.ctaHref ? (
          <div className="mt-10 text-center">
            <Button asChild size="lg">
              <a href={safeHref(data.ctaHref)}>{data.ctaLabel ?? 'Daftar Sekarang'}</a>
            </Button>
          </div>
        ) : null}
      </div>
    </section>
  );
}

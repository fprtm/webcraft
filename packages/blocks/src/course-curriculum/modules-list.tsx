import { BookOpen, Clock, CheckCircle2 } from 'lucide-react';
import { Button } from '@webcraft/ui/button';
import type { BlockComponentProps } from '../shared';
import { safeHref } from '../shared';
import type { CourseCurriculumData } from './types';

export function CourseCurriculumModulesList({ data }: BlockComponentProps<CourseCurriculumData>) {
  if (!data || data.modules.length === 0) return null;

  return (
    <section className="bg-background py-20">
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
        <div className="divide-border border-border mx-auto max-w-3xl divide-y rounded-2xl border">
          {data.modules.map((mod, i) => (
            <div key={i} className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <span className="bg-primary/10 text-primary flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold">{mod.title}</h3>
                    {mod.duration ? (
                      <span className="text-muted-foreground text-xs">{mod.duration}</span>
                    ) : null}
                  </div>
                </div>
                <span className="text-muted-foreground shrink-0 text-xs">
                  {mod.lessons.length} pelajaran
                </span>
              </div>
              <ul className="mt-4 space-y-1.5 pl-10">
                {mod.lessons.map((lesson, j) => (
                  <li key={j} className="text-muted-foreground flex items-center gap-2 text-sm">
                    <CheckCircle2 className="text-primary/60 h-3.5 w-3.5 shrink-0" />
                    {lesson}
                  </li>
                ))}
              </ul>
              {mod.outcomes && mod.outcomes.length > 0 ? (
                <div className="bg-muted/40 mt-4 rounded-lg px-4 py-3 pl-10">
                  <p className="text-foreground/70 text-xs font-medium">Yang akan kamu pelajari:</p>
                  <ul className="mt-1.5 space-y-1">
                    {mod.outcomes.map((o, k) => (
                      <li key={k} className="text-muted-foreground text-xs">
                        • {o}
                      </li>
                    ))}
                  </ul>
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

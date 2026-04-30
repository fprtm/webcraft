import type { BlockComponentProps } from '../shared';
import type { FooterData } from './types';

export function FooterSimple({ site, data }: BlockComponentProps<FooterData>) {
  const year = new Date().getFullYear();
  const copyright = data?.copyright ?? `© ${year} ${site.name}`;
  return (
    <footer className="border-t border-border bg-background px-6 py-10 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 text-center sm:flex-row sm:justify-between sm:text-left">
        <div>
          <p className="text-sm font-semibold text-foreground">{site.name}</p>
          {data?.tagline ? (
            <p className="text-xs text-muted-foreground">{data.tagline}</p>
          ) : null}
        </div>
        <p className="text-xs text-muted-foreground">{copyright}</p>
      </div>
    </footer>
  );
}

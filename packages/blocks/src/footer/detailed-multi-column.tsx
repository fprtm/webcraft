import type { BlockComponentProps } from '../shared';
import { safeHref } from '../shared';
import type { FooterData } from './types';

export function FooterDetailedMultiColumn({ site, data }: BlockComponentProps<FooterData>) {
  const year = new Date().getFullYear();
  const copyright = data?.copyright ?? `© ${year} ${site.name}`;
  return (
    <footer className="border-border bg-background border-t px-6 py-12 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="text-foreground text-base font-semibold">{site.name}</p>
            {data?.tagline ? (
              <p className="text-muted-foreground mt-2 max-w-md text-sm">{data.tagline}</p>
            ) : null}
            <address className="text-muted-foreground mt-4 text-sm not-italic">
              {site.contact.address}
              <br />
              {site.contact.city}
              {site.contact.province ? `, ${site.contact.province}` : ''}
              {site.contact.postalCode ? ` ${site.contact.postalCode}` : ''}
              <br />
              <a className="hover:text-foreground" href={`mailto:${site.contact.email}`}>
                {site.contact.email}
              </a>{' '}
              · {site.contact.phone}
            </address>
          </div>
          {(data?.columns ?? []).map((col) => (
            <div key={col.heading}>
              <p className="text-foreground text-sm font-semibold">{col.heading}</p>
              <ul className="mt-3 space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={safeHref(link.href)}
                      className="text-muted-foreground hover:text-foreground text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="border-border text-muted-foreground mt-10 border-t pt-6 text-xs">
          {copyright}
        </p>
      </div>
    </footer>
  );
}

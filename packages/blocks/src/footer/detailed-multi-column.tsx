import type { BlockComponentProps } from '../shared';
import type { FooterData } from './types';

export function FooterDetailedMultiColumn({
  site,
  data,
}: BlockComponentProps<FooterData>) {
  const year = new Date().getFullYear();
  const copyright = data?.copyright ?? `© ${year} ${site.name}`;
  return (
    <footer className="border-t border-border bg-background px-6 py-12 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="text-base font-semibold text-foreground">{site.name}</p>
            {data?.tagline ? (
              <p className="mt-2 max-w-md text-sm text-muted-foreground">
                {data.tagline}
              </p>
            ) : null}
            <address className="mt-4 not-italic text-sm text-muted-foreground">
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
              <p className="text-sm font-semibold text-foreground">{col.heading}</p>
              <ul className="mt-3 space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-10 border-t border-border pt-6 text-xs text-muted-foreground">
          {copyright}
        </p>
      </div>
    </footer>
  );
}

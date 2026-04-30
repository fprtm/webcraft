import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { SiteConfig } from '@webcraft/types';
import { siteWaLink } from '../shared';

export function ContactInfoBlock({ site }: { site: SiteConfig }) {
  return (
    <ul className="space-y-4 text-sm">
      <li className="flex gap-3">
        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
        <span className="text-foreground">
          {site.contact.address}
          <br />
          <span className="text-muted-foreground">
            {site.contact.city}
            {site.contact.province ? `, ${site.contact.province}` : ''}
          </span>
        </span>
      </li>
      <li className="flex gap-3">
        <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
        <a className="text-foreground hover:underline" href={`tel:${site.contact.phone}`}>
          {site.contact.phone}
        </a>
      </li>
      <li className="flex gap-3">
        <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
        <a
          className="text-foreground hover:underline"
          href={siteWaLink(site)}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp
        </a>
      </li>
      <li className="flex gap-3">
        <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
        <a className="text-foreground hover:underline" href={`mailto:${site.contact.email}`}>
          {site.contact.email}
        </a>
      </li>
      {site.contact.operationalHours.length ? (
        <li className="border-t border-border pt-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Jam Operasional
          </p>
          <dl className="mt-2 space-y-1">
            {site.contact.operationalHours.map((h) => (
              <div key={h.day} className="flex justify-between gap-4">
                <dt className="text-foreground">{h.day}</dt>
                <dd className="text-muted-foreground">{h.hours}</dd>
              </div>
            ))}
          </dl>
        </li>
      ) : null}
    </ul>
  );
}

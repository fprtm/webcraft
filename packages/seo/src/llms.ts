import type { SiteConfig } from '@webcraft/types';

interface BuildLlmsTxtInput {
  site: SiteConfig;
  /** Optional curated section URLs to spotlight for LLMs. */
  highlights?: { title: string; url: string; summary?: string }[];
}

/**
 * Build /llms.txt body per AEO best practice (PRD BAB 3.5).
 *
 * Plain-text manifest helping LLMs index a site's canonical pages and
 * key facts without scraping. Served from app/llms.txt/route.ts.
 */
export function buildLlmsTxt({ site, highlights = [] }: BuildLlmsTxtInput): string {
  const baseUrl = `https://${site.domain}`;
  const lines: string[] = [];

  lines.push(`# ${site.name}`);
  lines.push('');
  lines.push(`> ${site.tagline}`);
  lines.push('');
  lines.push(site.description);
  lines.push('');

  lines.push('## Contact');
  lines.push(`- Phone: ${site.contact.phone}`);
  lines.push(`- WhatsApp: https://wa.me/${site.contact.whatsapp}`);
  lines.push(`- Email: ${site.contact.email}`);
  lines.push(
    `- Address: ${site.contact.address}, ${site.contact.city}${
      site.contact.province ? `, ${site.contact.province}` : ''
    }`
  );
  lines.push('');

  if (highlights.length) {
    lines.push('## Key Pages');
    for (const h of highlights) {
      const summary = h.summary ? `: ${h.summary}` : '';
      lines.push(`- [${h.title}](${baseUrl}${h.url})${summary}`);
    }
    lines.push('');
  }

  lines.push('## Operational Hours');
  for (const h of site.contact.operationalHours) {
    lines.push(`- ${h.day}: ${h.hours}`);
  }

  return `${lines.join('\n')}\n`;
}

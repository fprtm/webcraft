import { buildLlmsTxt } from '@webcraft/seo';
import { site } from '../../content/site.config';

export const dynamic = 'force-static';

export function GET() {
  const body = buildLlmsTxt({
    site,
    highlights: [
      { title: 'Layanan', url: `https://${site.domain}/layanan`, summary: 'Daftar treatment & harga.' },
      { title: 'FAQ', url: `https://${site.domain}/faq`, summary: 'Pertanyaan yang sering ditanyakan.' },
      { title: 'Kontak', url: `https://${site.domain}/kontak`, summary: 'Lokasi, jam buka, WhatsApp.' },
    ],
  });
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

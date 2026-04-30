import { MessageCircle } from 'lucide-react';
import type { BlockComponentProps } from '../shared';
import { siteWaLink } from '../shared';
import type { CtaData } from './types';

/**
 * Floating WhatsApp button — fixed bottom-right.
 *
 * Renders only when `site.features.floatingWA` is true so the same
 * block sequence works for clients without WA.
 */
export function CtaWaFloating({ site, data }: BlockComponentProps<CtaData>) {
  if (!site.features.floatingWA) return null;
  const href = siteWaLink(site, data?.waMessage);
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Hubungi kami via WhatsApp"
      className="fixed bottom-4 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 sm:bottom-6 sm:right-6 sm:h-16 sm:w-16"
    >
      <MessageCircle className="h-7 w-7" aria-hidden />
    </a>
  );
}

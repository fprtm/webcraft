import Image from 'next/image';
import type { BlockComponentProps } from '../shared';
import { safeHref } from '../shared';

export interface LogoCloudItem {
  src: string;
  alt: string;
  href?: string;
}

export interface LogoCloudData {
  heading?: string;
  items: LogoCloudItem[];
}

function LogoImage({ item }: { item: LogoCloudItem }) {
  return (
    <Image
      src={item.src}
      alt={item.alt}
      width={140}
      height={48}
      className="h-12 w-auto object-contain opacity-70 transition-opacity hover:opacity-100"
    />
  );
}

export function LogoCloudGrid({ data }: BlockComponentProps<LogoCloudData>) {
  if (!data || data.items.length === 0) return null;
  return (
    <section className="bg-background py-16">
      <div className="container mx-auto px-4">
        {data.heading ? (
          <p className="text-muted-foreground mb-8 text-center text-sm font-semibold uppercase tracking-wider">
            {data.heading}
          </p>
        ) : null}
        <ul className="mx-auto grid max-w-5xl grid-cols-2 items-center justify-items-center gap-8 sm:grid-cols-3 md:grid-cols-5">
          {data.items.map((item) => (
            <li key={item.src}>
              {item.href ? (
                <a href={safeHref(item.href)} target="_blank" rel="noreferrer noopener">
                  <LogoImage item={item} />
                </a>
              ) : (
                <LogoImage item={item} />
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function LogoCloudMarquee({ data }: BlockComponentProps<LogoCloudData>) {
  if (!data || data.items.length === 0) return null;
  // CSS-only marquee: duplicate the list and animate via inline style.
  return (
    <section className="bg-background overflow-hidden py-16">
      <div className="container mx-auto px-4">
        {data.heading ? (
          <p className="text-muted-foreground mb-8 text-center text-sm font-semibold uppercase tracking-wider">
            {data.heading}
          </p>
        ) : null}
      </div>
      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <ul
          className="flex w-max animate-[wc-marquee_30s_linear_infinite] gap-12"
          style={{ animationName: 'wc-marquee' }}
        >
          {[...data.items, ...data.items].map((item, idx) => (
            <li key={`${item.src}-${idx}`} className="flex-shrink-0">
              <LogoImage item={item} />
            </li>
          ))}
        </ul>
      </div>
      <style>{`
        @keyframes wc-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  heading: string;
  links: FooterLink[];
}

export interface FooterData {
  /** Marketing copyline shown below logo. */
  tagline?: string;
  /** Bottom copyright; falls back to "© {year} {site.name}". */
  copyright?: string;
  /** Optional link columns shown next to NAP. */
  columns?: FooterColumn[];
}

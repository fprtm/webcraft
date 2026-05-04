export interface Treatment {
  name: string;
  description?: string;
  duration?: string;
  price?: string;
  benefits?: string[];
  badge?: string;
}

export interface TreatmentListData {
  heading?: string;
  subheading?: string;
  treatments: Treatment[];
  ctaLabel?: string;
  ctaHref?: string;
  ctaWhatsapp?: string;
}

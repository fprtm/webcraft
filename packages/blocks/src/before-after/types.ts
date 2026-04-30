export interface BeforeAfterPair {
  beforeSrc: string;
  afterSrc: string;
  alt: string;
  caption?: string;
}

export interface BeforeAfterData {
  heading?: string;
  subheading?: string;
  pairs: BeforeAfterPair[];
}

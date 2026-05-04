export interface QuoteField {
  name: string;
  label: string;
  type: 'text' | 'number' | 'select' | 'textarea';
  options?: string[];
  required?: boolean;
  placeholder?: string;
}

export interface QuoteBuilderData {
  heading?: string;
  subheading?: string;
  fields: QuoteField[];
  formAction?: string;
  submitLabel?: string;
  successMessage?: string;
  disclaimer?: string;
}

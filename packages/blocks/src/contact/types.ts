export interface ContactData {
  heading?: string;
  subheading?: string;
  /** Override form action endpoint. Defaults to `/api/contact`. */
  formAction?: string;
  /** Submit button label. */
  submitLabel?: string;
  /** Success message after submit. */
  successMessage?: string;
}

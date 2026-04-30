export interface BookingService {
  id: string;
  name: string;
  durationMinutes?: number;
  priceLabel?: string;
}

export interface BookingData {
  heading?: string;
  subheading?: string;
  /** Services the visitor can choose from. */
  services: BookingService[];
  /** Where to POST the form. Defaults to `/api/booking`. */
  formAction?: string;
  /** Optional ISO time slots offered by `inline-form`. */
  timeSlots?: string[];
}

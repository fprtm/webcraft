/**
 * Schema.org type identifiers used in JSON-LD generation — see PRD BAB 3.2.2.
 *
 * Subset chosen to cover the four industry presets without requiring callers
 * to memorise the entire schema.org vocabulary.
 */
export type SchemaBusinessType =
  | 'LocalBusiness'
  | 'MedicalBusiness'
  | 'ProfessionalService'
  | 'Restaurant'
  | 'FoodEstablishment'
  | 'Store'
  | 'HealthAndBeautyBusiness'
  | 'AutomotiveBusiness'
  | 'HomeAndConstructionBusiness';

/** Crockford-style price-tier label used by `LocalBusiness.priceRange`. */
export type PriceRange = '$' | '$$' | '$$$' | '$$$$';

export type PaymentMethod =
  | 'Cash'
  | 'QRIS'
  | 'Credit Card'
  | 'Debit Card'
  | 'Bank Transfer'
  | 'GoPay'
  | 'OVO'
  | 'DANA'
  | 'ShopeePay';

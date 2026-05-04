import { type Dictionary, type Locale, dictionaries } from './dictionaries';

export { dictionaries, idDictionary, enDictionary } from './dictionaries';
export type { Dictionary, Locale } from './dictionaries';

/**
 * Resolve a translated string. Falls back to:
 *   1. site override dictionary (if provided)
 *   2. requested locale's default dictionary
 *   3. Indonesian (id) default dictionary
 *   4. the key itself (so missing keys are visible in dev)
 */
export function t(
  key: string,
  locale: Locale = 'id',
  override?: Partial<Record<Locale, Dictionary>>,
): string {
  return override?.[locale]?.[key] ?? dictionaries[locale][key] ?? dictionaries.id[key] ?? key;
}

/**
 * Curried helper for cleaner call sites:
 *
 *   const tr = makeTranslator('en', site.i18n);
 *   tr('cta.bookNow') // → "Book Now"
 */
export function makeTranslator(
  locale: Locale = 'id',
  override?: Partial<Record<Locale, Dictionary>>,
) {
  return (key: string) => t(key, locale, override);
}

/** Resolve current locale from site.config.locale ("id-ID" → "id"). */
export function localeFromConfig(localeTag?: string): Locale {
  if (!localeTag) return 'id';
  const lang = localeTag.toLowerCase().split('-')[0];
  return lang === 'en' ? 'en' : 'id';
}

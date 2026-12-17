import es from './es.json';
import en from './en.json';

export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'es';

export type Dictionary = typeof es;
const dictionaries: Record<Locale, Dictionary> = { es, en };

export function isLocale(value: string | undefined): value is Locale {
  return locales.includes(value as Locale);
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Resuelve un texto bilingüe `{ es, en }` o un string simple. */
export function pick<T>(value: string | Record<Locale, T>, locale: Locale): string | T {
  return typeof value === 'string' ? value : value[locale];
}

/** Une `base` (p. ej. "/Portafolio") con una ruta, sin duplicar ni perder barras. */
export function withBase(path: string, base: string = import.meta.env.BASE_URL): string {
  const cleanBase = base.replace(/\/+$/, '');
  const cleanPath = path.replace(/^\/+/, '');
  return `${cleanBase}/${cleanPath}`;
}

/** Ruta de la home para un idioma: `/` para español, `/en/` para inglés. */
export function localePath(locale: Locale, base?: string): string {
  return withBase(locale === defaultLocale ? '' : `${locale}/`, base);
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'es' ? 'en' : 'es';
}

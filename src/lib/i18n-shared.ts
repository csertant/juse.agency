export const LOCALES = ["en", "fr", "hu"] as const;
export type Locale = (typeof LOCALES)[number];

export function hasLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function pickLocalized<T>(
  map: Partial<Record<Locale, T>> | undefined,
  locale: Locale,
  fallback: T
): T {
  if (!map) return fallback;
  return map[locale] ?? map.en ?? fallback;
}

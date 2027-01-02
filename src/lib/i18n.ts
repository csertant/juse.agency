import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale, LOCALES, pickLocalized, type Locale } from "./i18n-shared";

export { hasLocale, LOCALES, pickLocalized };
export type { Locale };

export type Dictionary = typeof import("@/dictionaries/en.json");

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("@/dictionaries/en.json").then((m) => m.default),
  fr: () => import("@/dictionaries/fr.json").then((m) => m.default),
  hu: () => import("@/dictionaries/hu.json").then((m) => m.default),
};

export async function getCurrentLocale(): Promise<Locale> {
  const current = await lang();
  if (!current || !hasLocale(current)) notFound();
  return current;
}

export async function getDictionary(locale?: Locale): Promise<Dictionary> {
  const target = locale ?? (await getCurrentLocale());
  return dictionaries[target]();
}

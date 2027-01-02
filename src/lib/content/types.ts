import type { Locale } from "@/lib/i18n-shared";

export type LocalizedString = Partial<Record<Locale, string>> & { en: string };
export type LocalizedParagraphs = Partial<Record<Locale, string[]>> & {
  en: string[];
};

export type MediaKind = "image" | "video" | "embed";

export interface MediaItem {
  id: string;
  kind: MediaKind;
  src: string;
  poster?: string;
  alt: LocalizedString;
  width: number;
  height: number;
  aspectRatio: number;
  blurDataURL?: string;
}

export interface AttributeItem {
  id: string;
  key: LocalizedString;
  value: string;
  url?: string;
}

export interface Project {
  id: string;
  slug: string;
  title: LocalizedString;
  date: string;
  gallery: MediaItem[];
  description: LocalizedParagraphs;
  attributes: AttributeItem[];
}

export interface Feature {
  id: string;
  slug: string;
  label: LocalizedString;
  order: number;
}

export type PriceUnit = "h" | "day" | "pcs";

export interface CatalogPricing {
  unit: PriceUnit;
  huf: number;
  eur: number;
}

export interface CatalogItem {
  id: string;
  code: string;
  slug: string;
  title: LocalizedString;
  gallery: MediaItem[];
  description: LocalizedParagraphs;
  attributes: AttributeItem[];
  features: string[]; // feature slugs
  pricing: CatalogPricing;
  available: boolean;
}

export interface MemberGroup {
  id: string;
  label: LocalizedString;
  names: string[];
}

export interface AboutPage {
  media: MediaItem;
  title: string;
  body: LocalizedParagraphs;
  memberGroups: MemberGroup[];
}

export interface CopyrightPage {
  title: LocalizedString;
  body: LocalizedParagraphs;
}

export interface SiteSettings {
  brandName: string;
  email: string;
  instagramHandle: string;
  instagramUrl: string;
  featuredProjectSlug: string;
  colophonName: string;
  colophonUrl: string;
}

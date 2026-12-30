import { cacheLife, cacheTag } from "next/cache";
import { sanityClient } from "@/sanity/lib/client";
import {
  ABOUT_QUERY,
  CATALOG_BY_SLUG_QUERY,
  CATALOG_QUERY,
  COPYRIGHT_QUERY,
  FEATURES_QUERY,
  PROJECT_BY_SLUG_QUERY,
  PROJECTS_QUERY,
  SETTINGS_QUERY,
} from "@/sanity/lib/queries";
import {
  PLACEHOLDER_ABOUT,
  PLACEHOLDER_COPYRIGHT,
  PLACEHOLDER_SETTINGS,
} from "./placeholder/fixtures";
import type {
  AboutPage,
  AttributeItem,
  CatalogItem,
  CopyrightPage,
  Feature,
  LocalizedParagraphs,
  LocalizedString,
  MediaItem,
  PriceUnit,
  Project,
  SiteSettings,
} from "./types";

interface IntlEntry {
  _key?: string;
  language?: string;
  value?: string;
}

interface RawMedia {
  _key?: string;
  kind?: "image" | "video" | "embed";
  aspectRatio?: number;
  alt?: IntlEntry[];
  embedUrl?: string;
  imageAsset?: {
    url?: string;
    metadata?: {
      lqip?: string;
      dimensions?: { width?: number; height?: number; aspectRatio?: number };
    };
  };
  videoUrl?: string;
  posterUrl?: string;
}

interface RawAttribute {
  _key?: string;
  keyLabel?: IntlEntry[];
  value?: string;
  url?: string;
}

function toLocalizedString(
  entries: IntlEntry[] | undefined,
  fallback = ""
): LocalizedString {
  const result: Partial<Record<"en" | "fr" | "hu", string>> = {};
  for (const entry of entries ?? []) {
    const code = entry.language ?? entry._key;
    if ((code === "en" || code === "fr" || code === "hu") && entry.value) {
      result[code] = entry.value;
    }
  }
  return {
    en: result.en ?? fallback,
    ...(result.fr ? { fr: result.fr } : {}),
    ...(result.hu ? { hu: result.hu } : {}),
  };
}

function toLocalizedParagraphs(
  entries: IntlEntry[] | undefined
): LocalizedParagraphs {
  const result: Partial<Record<"en" | "fr" | "hu", string[]>> = {};
  for (const entry of entries ?? []) {
    const code = entry.language ?? entry._key;
    if ((code === "en" || code === "fr" || code === "hu") && entry.value) {
      result[code] = entry.value
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean);
    }
  }
  return {
    en: result.en ?? [],
    ...(result.fr ? { fr: result.fr } : {}),
    ...(result.hu ? { hu: result.hu } : {}),
  };
}

function mapMedia(raw: RawMedia | undefined, idx: number): MediaItem {
  const kind = raw?.kind ?? "image";
  const dims = raw?.imageAsset?.metadata?.dimensions;
  const width = dims?.width ?? 1000;
  const height = dims?.height ?? 1000;
  const aspectRatio = raw?.aspectRatio ?? dims?.aspectRatio ?? width / height;

  return {
    id: raw?._key ?? `media-${idx}`,
    kind,
    src:
      kind === "video"
        ? (raw?.videoUrl ?? "")
        : kind === "embed"
          ? (raw?.embedUrl ?? "")
          : (raw?.imageAsset?.url ?? ""),
    poster: raw?.posterUrl,
    alt: toLocalizedString(raw?.alt, ""),
    width,
    height,
    aspectRatio,
    blurDataURL: raw?.imageAsset?.metadata?.lqip,
  };
}

function mapAttributes(raw: RawAttribute[] | undefined): AttributeItem[] {
  return (raw ?? []).map((a, idx) => ({
    id: a._key ?? `attr-${idx}`,
    key: toLocalizedString(a.keyLabel, ""),
    value: a.value ?? "",
    ...(a.url ? { url: a.url } : {}),
  }));
}

interface RawProject {
  _id: string;
  slug: string;
  title?: IntlEntry[];
  date: string;
  description?: IntlEntry[];
  gallery?: RawMedia[];
  attributes?: RawAttribute[];
}

function mapProject(raw: RawProject): Project {
  return {
    id: raw._id,
    slug: raw.slug,
    title: toLocalizedString(raw.title, raw.slug),
    date: raw.date,
    gallery: (raw.gallery ?? []).map(mapMedia),
    description: toLocalizedParagraphs(raw.description),
    attributes: mapAttributes(raw.attributes),
  };
}

interface RawCatalogItem {
  _id: string;
  code: string;
  slug: string;
  title?: IntlEntry[];
  description?: IntlEntry[];
  gallery?: RawMedia[];
  attributes?: RawAttribute[];
  features?: Array<string | null>;
  pricing?: { unit?: PriceUnit; huf?: number; eur?: number };
  available?: boolean;
}

function mapCatalogItem(raw: RawCatalogItem): CatalogItem {
  return {
    id: raw._id,
    code: raw.code,
    slug: raw.slug,
    title: toLocalizedString(raw.title, raw.slug),
    gallery: (raw.gallery ?? []).map(mapMedia),
    description: toLocalizedParagraphs(raw.description),
    attributes: mapAttributes(raw.attributes),
    features: (raw.features ?? []).filter((f): f is string => Boolean(f)),
    pricing: {
      unit: raw.pricing?.unit ?? "h",
      huf: raw.pricing?.huf ?? 0,
      eur: raw.pricing?.eur ?? 0,
    },
    available: raw.available ?? true,
  };
}

export async function getSanitySettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife("max");
  cacheTag("settings");
  const data = await sanityClient.fetch<Partial<SiteSettings> | null>(
    SETTINGS_QUERY
  );
  return {
    brandName: data?.brandName ?? PLACEHOLDER_SETTINGS.brandName,
    email: data?.email ?? PLACEHOLDER_SETTINGS.email,
    instagramHandle:
      data?.instagramHandle ?? PLACEHOLDER_SETTINGS.instagramHandle,
    instagramUrl: data?.instagramUrl ?? PLACEHOLDER_SETTINGS.instagramUrl,
    featuredProjectSlug:
      data?.featuredProjectSlug ?? PLACEHOLDER_SETTINGS.featuredProjectSlug,
    colophonName: data?.colophonName ?? PLACEHOLDER_SETTINGS.colophonName,
    colophonUrl: data?.colophonUrl ?? PLACEHOLDER_SETTINGS.colophonUrl,
  };
}

export async function getSanityProjects(): Promise<Project[]> {
  "use cache";
  cacheLife("max");
  cacheTag("project");
  const rows = await sanityClient.fetch<RawProject[]>(PROJECTS_QUERY);
  return (rows ?? []).map(mapProject);
}

export async function getSanityProject(slug: string): Promise<Project | null> {
  "use cache";
  cacheLife("max");
  cacheTag("project", `project:${slug}`);
  const row = await sanityClient.fetch<RawProject | null>(
    PROJECT_BY_SLUG_QUERY,
    { slug }
  );
  return row ? mapProject(row) : null;
}

export async function getSanityFeatures(): Promise<Feature[]> {
  "use cache";
  cacheLife("max");
  cacheTag("feature");
  const rows = await sanityClient.fetch<
    Array<{ _id: string; slug: string; label?: IntlEntry[]; order?: number }>
  >(FEATURES_QUERY);
  return (rows ?? []).map((f) => ({
    id: f._id,
    slug: f.slug,
    label: toLocalizedString(f.label, f.slug),
    order: f.order ?? 0,
  }));
}

export async function getSanityCatalog(): Promise<CatalogItem[]> {
  "use cache";
  cacheLife("max");
  cacheTag("catalog");
  const rows = await sanityClient.fetch<RawCatalogItem[]>(CATALOG_QUERY);
  return (rows ?? []).map(mapCatalogItem);
}

export async function getSanityCatalogItem(
  slug: string
): Promise<CatalogItem | null> {
  "use cache";
  cacheLife("max");
  cacheTag("catalog", `catalog:${slug}`);
  const row = await sanityClient.fetch<RawCatalogItem | null>(
    CATALOG_BY_SLUG_QUERY,
    { slug }
  );
  return row ? mapCatalogItem(row) : null;
}

export async function getSanityAbout(): Promise<AboutPage> {
  "use cache";
  cacheLife("max");
  cacheTag("about");
  const data = await sanityClient.fetch<{
    title?: string;
    body?: IntlEntry[];
    media?: RawMedia;
    memberGroups?: Array<{
      _key?: string;
      label?: IntlEntry[];
      names?: string[];
    }>;
  } | null>(ABOUT_QUERY);

  if (!data) return PLACEHOLDER_ABOUT;
  return {
    title: data.title ?? PLACEHOLDER_ABOUT.title,
    media: data.media ? mapMedia(data.media, 0) : PLACEHOLDER_ABOUT.media,
    body: toLocalizedParagraphs(data.body),
    memberGroups: (data.memberGroups ?? []).map((g, idx) => ({
      id: g._key ?? `mg-${idx}`,
      label: toLocalizedString(g.label, ""),
      names: g.names ?? [],
    })),
  };
}

export async function getSanityCopyright(): Promise<CopyrightPage> {
  "use cache";
  cacheLife("max");
  cacheTag("copyright");
  const data = await sanityClient.fetch<{
    title?: IntlEntry[];
    body?: IntlEntry[];
  } | null>(COPYRIGHT_QUERY);

  if (!data) return PLACEHOLDER_COPYRIGHT;
  return {
    title: toLocalizedString(data.title, "copyright"),
    body: toLocalizedParagraphs(data.body),
  };
}

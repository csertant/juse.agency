import type {
  AboutPage,
  CatalogItem,
  CopyrightPage,
  Feature,
  Project,
  SiteSettings,
} from "./types";
import {
  PLACEHOLDER_ABOUT,
  PLACEHOLDER_CATALOG,
  PLACEHOLDER_COPYRIGHT,
  PLACEHOLDER_FEATURES,
  PLACEHOLDER_PROJECTS,
  PLACEHOLDER_SETTINGS,
} from "./placeholder/fixtures";

const useSanity = Boolean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID);

async function sanityModule() {
  return import("./sanity");
}

export async function getSettings(): Promise<SiteSettings> {
  if (useSanity) return (await sanityModule()).getSanitySettings();
  return PLACEHOLDER_SETTINGS;
}

export async function getProjects(): Promise<Project[]> {
  if (useSanity) return (await sanityModule()).getSanityProjects();
  return [...PLACEHOLDER_PROJECTS].sort((a, b) => b.date.localeCompare(a.date));
}

export async function getProject(slug: string): Promise<Project | null> {
  if (useSanity) return (await sanityModule()).getSanityProject(slug);
  return PLACEHOLDER_PROJECTS.find((p) => p.slug === slug) ?? null;
}

export async function getFeaturedProject(): Promise<Project | null> {
  const [settings, projects] = await Promise.all([getSettings(), getProjects()]);
  return (
    projects.find((p) => p.slug === settings.featuredProjectSlug) ??
    projects[0] ??
    null
  );
}

export async function getFeatures(): Promise<Feature[]> {
  if (useSanity) return (await sanityModule()).getSanityFeatures();
  return [...PLACEHOLDER_FEATURES].sort((a, b) => a.order - b.order);
}

export async function getCatalog(): Promise<CatalogItem[]> {
  if (useSanity) return (await sanityModule()).getSanityCatalog();
  return PLACEHOLDER_CATALOG;
}

export async function getCatalogItem(slug: string): Promise<CatalogItem | null> {
  if (useSanity) return (await sanityModule()).getSanityCatalogItem(slug);
  return PLACEHOLDER_CATALOG.find((item) => item.slug === slug) ?? null;
}

export async function getAbout(): Promise<AboutPage> {
  if (useSanity) return (await sanityModule()).getSanityAbout();
  return PLACEHOLDER_ABOUT;
}

export async function getCopyright(): Promise<CopyrightPage> {
  if (useSanity) return (await sanityModule()).getSanityCopyright();
  return PLACEHOLDER_COPYRIGHT;
}

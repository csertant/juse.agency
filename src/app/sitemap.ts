import type { MetadataRoute } from "next";
import { getCatalog, getProjects } from "@/lib/content";
import { LOCALES } from "@/lib/i18n-shared";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://juseagency.com";
  const [projects, catalog] = await Promise.all([getProjects(), getCatalog()]);

  const staticPaths = [
    "",
    "/work",
    "/catalog",
    "/about",
    "/contact",
    "/legal/copyright",
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const loc of LOCALES) {
    for (const p of staticPaths) {
      entries.push({
        url: `${siteUrl}/${loc}${p}`,
        changeFrequency: "weekly",
        priority: p === "" ? 1 : 0.7,
      });
    }
    for (const project of projects) {
      entries.push({
        url: `${siteUrl}/${loc}/work/${project.slug}`,
        lastModified: new Date(project.date),
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }
    for (const item of catalog) {
      entries.push({
        url: `${siteUrl}/${loc}/catalog/${item.slug}`,
        changeFrequency: "monthly",
        priority: 0.6,
      });
    }
  }

  return entries;
}

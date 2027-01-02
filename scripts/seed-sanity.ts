/**
 * One-off Sanity seed script.
 * Usage:
 *   SANITY_API_WRITE_TOKEN=... NEXT_PUBLIC_SANITY_PROJECT_ID=... pnpm exec tsx scripts/seed-sanity.ts
 */
import fs from "node:fs";
import path from "node:path";
import { createClient } from "next-sanity";
import {
  PLACEHOLDER_ABOUT,
  PLACEHOLDER_CATALOG,
  PLACEHOLDER_COPYRIGHT,
  PLACEHOLDER_FEATURES,
  PLACEHOLDER_PROJECTS,
  PLACEHOLDER_SETTINGS,
} from "../src/lib/content/placeholder/fixtures";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;

if (!projectId || !token) {
  console.error(
    "Missing NEXT_PUBLIC_SANITY_PROJECT_ID or SANITY_API_WRITE_TOKEN."
  );
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2025-02-19",
  token,
  useCdn: false,
});

const toIntlString = (obj: Partial<Record<"en" | "fr" | "hu", string>>) =>
  Object.entries(obj)
    .filter(([, v]) => Boolean(v))
    .map(([language, value]) => ({ _key: language, language, value }));

const toIntlText = (obj: Partial<Record<"en" | "fr" | "hu", string[]>>) =>
  Object.entries(obj)
    .filter(([, v]) => Array.isArray(v) && v.length > 0)
    .map(([language, value]) => ({
      _key: language,
      language,
      value: (value ?? []).join("\n\n"),
    }));

const uploadedAssets = new Map<string, string>();

async function uploadPublicFile(src: string): Promise<string> {
  const cached = uploadedAssets.get(src);
  if (cached) return cached;
  const abs = path.join(process.cwd(), "public", src.replace(/^\//, ""));
  const asset = await client.assets.upload(
    "image",
    fs.createReadStream(abs),
    { filename: path.basename(abs) }
  );
  uploadedAssets.set(src, asset._id);
  return asset._id;
}

async function main() {
  console.log(`Seeding Sanity (${projectId}/${dataset})...`);

  // Features
  for (const f of PLACEHOLDER_FEATURES) {
    await client.createOrReplace({
      _id: `feature-${f.slug}`,
      _type: "feature",
      slug: { _type: "slug", current: f.slug },
      label: toIntlString(f.label),
      order: f.order,
    });
  }

  // Attribute keys
  const keyMap = new Map<string, string>();
  const allAttrs = [
    ...PLACEHOLDER_PROJECTS.flatMap((p) => p.attributes),
    ...PLACEHOLDER_CATALOG.flatMap((c) => c.attributes),
  ];
  for (const a of allAttrs) {
    if (keyMap.has(a.key.en)) continue;
    const keyId = `attrKey-${a.key.en.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    await client.createOrReplace({
      _id: keyId,
      _type: "attributeKey",
      label: toIntlString(a.key),
    });
    keyMap.set(a.key.en, keyId);
  }

  // Projects
  for (const p of PLACEHOLDER_PROJECTS) {
    const gallery = [];
    for (const m of p.gallery) {
      const assetId = await uploadPublicFile(m.src);
      gallery.push({
        _key: m.id,
        _type: "mediaItem",
        kind: "image",
        image: { _type: "image", asset: { _type: "reference", _ref: assetId } },
        alt: toIntlString(m.alt),
      });
    }
    await client.createOrReplace({
      _id: `project-${p.slug}`,
      _type: "project",
      title: toIntlString(p.title),
      slug: { _type: "slug", current: p.slug },
      date: p.date,
      gallery,
      description: toIntlText(p.description),
      attributes: p.attributes.map((a) => ({
        _key: a.id,
        _type: "attribute",
        key: { _type: "reference", _ref: keyMap.get(a.key.en)! },
        value: a.value,
        ...(a.url ? { url: a.url } : {}),
      })),
    });
  }

  // Catalog items
  for (const item of PLACEHOLDER_CATALOG) {
    const gallery = [];
    for (const m of item.gallery) {
      const assetId = await uploadPublicFile(m.src);
      gallery.push({
        _key: m.id,
        _type: "mediaItem",
        kind: "image",
        image: { _type: "image", asset: { _type: "reference", _ref: assetId } },
        alt: toIntlString(m.alt),
      });
    }
    await client.createOrReplace({
      _id: `catalog-${item.slug}`,
      _type: "catalogItem",
      code: item.code,
      title: toIntlString(item.title),
      slug: { _type: "slug", current: item.slug },
      gallery,
      description: toIntlText(item.description),
      attributes: item.attributes.map((a) => ({
        _key: a.id,
        _type: "attribute",
        key: { _type: "reference", _ref: keyMap.get(a.key.en)! },
        value: a.value,
        ...(a.url ? { url: a.url } : {}),
      })),
      features: item.features.map((slug) => ({
        _key: slug,
        _type: "reference",
        _ref: `feature-${slug}`,
      })),
      pricing: item.pricing,
      available: item.available,
    });
  }

  // Singletons
  const aboutAssetId = await uploadPublicFile(PLACEHOLDER_ABOUT.media.src);
  await client.createOrReplace({
    _id: "aboutPage",
    _type: "aboutPage",
    title: PLACEHOLDER_ABOUT.title,
    media: {
      _type: "mediaItem",
      kind: "image",
      image: { _type: "image", asset: { _type: "reference", _ref: aboutAssetId } },
      alt: toIntlString(PLACEHOLDER_ABOUT.media.alt),
    },
    body: toIntlText(PLACEHOLDER_ABOUT.body),
    memberGroups: PLACEHOLDER_ABOUT.memberGroups.map((g) => ({
      _key: g.id,
      label: toIntlString(g.label),
      names: g.names,
    })),
  });

  await client.createOrReplace({
    _id: "copyrightPage",
    _type: "copyrightPage",
    title: toIntlString(PLACEHOLDER_COPYRIGHT.title),
    body: toIntlText(PLACEHOLDER_COPYRIGHT.body),
  });

  await client.createOrReplace({
    _id: "siteSettings",
    _type: "siteSettings",
    brandName: PLACEHOLDER_SETTINGS.brandName,
    email: PLACEHOLDER_SETTINGS.email,
    instagramHandle: PLACEHOLDER_SETTINGS.instagramHandle,
    instagramUrl: PLACEHOLDER_SETTINGS.instagramUrl,
    featuredProject: {
      _type: "reference",
      _ref: `project-${PLACEHOLDER_SETTINGS.featuredProjectSlug}`,
    },
    colophonName: PLACEHOLDER_SETTINGS.colophonName,
    colophonUrl: PLACEHOLDER_SETTINGS.colophonUrl,
  });

  console.log("Seed complete.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

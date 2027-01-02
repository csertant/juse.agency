import { defineField, defineType } from "sanity";
import { galleryUploadDescription } from "../lib/imageUploadLimit";

export const catalogItem = defineType({
  name: "catalogItem",
  title: "Catalog Item",
  type: "document",
  fields: [
    defineField({
      name: "code",
      title: "Inventory code",
      type: "string",
      description: "Manually entered unique code (e.g. AI, AII, BI).",
      validation: (Rule) =>
        Rule.required().custom(async (value, context) => {
          if (!value) return true;
          const client = context.getClient({ apiVersion: "2025-02-19" });
          const docId = context.document?._id?.replace(/^drafts\./, "") ?? "";
          const count = await client.fetch<number>(
            `count(*[_type == "catalogItem" && code == $code && !(_id in [$id, "drafts." + $id])])`,
            { code: value, id: docId }
          );
          return count === 0 || `Code "${value}" is already used by another item.`;
        }),
    }),
    defineField({
      name: "title",
      title: "Title (en / fr / hu)",
      type: "internationalizedArrayString",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: (doc) => {
          const title = (doc as { title?: Array<{ language?: string; _key?: string; value?: string }> }).title;
          if (!Array.isArray(title)) return "";
          return title.find((i) => (i.language || i._key) === "en")?.value || title[0]?.value || "";
        },
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "gallery",
      title: "Gallery",
      type: "array",
      description: galleryUploadDescription,
      of: [{ type: "mediaItem" }],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "description",
      title: "Description (en / fr / hu)",
      type: "internationalizedArrayText",
    }),
    defineField({
      name: "attributes",
      title: "Details (&)",
      type: "array",
      of: [{ type: "attribute" }],
    }),
    defineField({
      name: "features",
      title: "Filter features",
      type: "array",
      of: [{ type: "reference", to: [{ type: "feature" }] }],
    }),
    defineField({
      name: "pricing",
      title: "Pricing",
      type: "pricing",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "available",
      title: "Available for rent",
      type: "boolean",
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      code: "code",
      title: "title",
      media: "gallery.0.image",
      eur: "pricing.eur",
      unit: "pricing.unit",
    },
    prepare({ code, title, media, eur, unit }) {
      const en = Array.isArray(title)
        ? (title.find((i: { _key?: string; language?: string; value?: string }) => (i.language || i._key) === "en")?.value ??
          title[0]?.value)
        : undefined;
      return {
        title: `${code || "?"} — ${en || "Untitled"}`,
        subtitle: eur != null && unit ? `${eur} EUR / ${unit}` : "",
        media,
      };
    },
  },
});

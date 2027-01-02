import { defineField, defineType } from "sanity";
import { galleryUploadDescription } from "../lib/imageUploadLimit";

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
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
      name: "date",
      title: "Date",
      type: "date",
      description: "Used to sort projects in reverse chronological order.",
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
      title: "Details / Credits (&)",
      type: "array",
      of: [{ type: "attribute" }],
    }),
  ],
  orderings: [
    {
      title: "Date (newest first)",
      name: "dateDesc",
      by: [{ field: "date", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      date: "date",
      media: "gallery.0.image",
    },
    prepare({ title, date, media }) {
      const en = Array.isArray(title)
        ? (title.find((i: { _key?: string; language?: string; value?: string }) => (i.language || i._key) === "en")?.value ??
          title[0]?.value)
        : undefined;
      return {
        title: en || "Untitled project",
        subtitle: date || "",
        media,
      };
    },
  },
});

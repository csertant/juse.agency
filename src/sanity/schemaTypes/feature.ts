import { defineField, defineType } from "sanity";

export const feature = defineType({
  name: "feature",
  title: "Catalog Feature / Filter",
  type: "document",
  fields: [
    defineField({
      name: "label",
      title: "Label (en / fr / hu)",
      type: "internationalizedArrayString",
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "slug",
      title: "Filter slug",
      type: "slug",
      options: {
        source: (doc) => {
          const label = (doc as { label?: Array<{ language?: string; _key?: string; value?: string }> }).label;
          if (!Array.isArray(label)) return "";
          return label.find((i) => (i.language || i._key) === "en")?.value || label[0]?.value || "";
        },
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "order",
      title: "Sort order",
      type: "number",
      initialValue: 0,
    }),
  ],
  preview: {
    select: { label: "label", order: "order" },
    prepare({ label, order }) {
      const en = Array.isArray(label)
        ? (label.find((i: { _key?: string; language?: string; value?: string }) => (i.language || i._key) === "en")?.value ??
          label[0]?.value)
        : undefined;
      return {
        title: en || "Feature",
        subtitle: `order: ${order ?? 0}`,
      };
    },
  },
});

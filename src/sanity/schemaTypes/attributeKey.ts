import { defineField, defineType } from "sanity";

export const attributeKey = defineType({
  name: "attributeKey",
  title: "Attribute Key",
  type: "document",
  fields: [
    defineField({
      name: "label",
      title: "Label (en / fr / hu)",
      type: "internationalizedArrayString",
      description: "Created once and reused across projects and catalog items (e.g. photographer / photographe / fotós).",
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: {
    select: { label: "label" },
    prepare({ label }) {
      const en = Array.isArray(label)
        ? (label.find((i: { _key?: string; language?: string; value?: string }) => (i.language || i._key) === "en")?.value ??
          label[0]?.value)
        : undefined;
      return { title: en || "Untitled key" };
    },
  },
});

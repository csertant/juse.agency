import { defineField, defineType } from "sanity";

export const attribute = defineType({
  name: "attribute",
  title: "Attribute",
  type: "object",
  fields: [
    defineField({
      name: "key",
      title: "Key",
      type: "reference",
      to: [{ type: "attributeKey" }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "value",
      title: "Value",
      type: "string",
      description: "Shared across languages (e.g. semuel.breuer, 2026).",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "url",
      title: "Optional link URL",
      type: "url",
      description: "If set, the value renders as an underlined link.",
    }),
  ],
  preview: {
    select: {
      keyLabel: "key.label",
      value: "value",
    },
    prepare({ keyLabel, value }) {
      const first = Array.isArray(keyLabel)
        ? (keyLabel.find((i: { _key?: string; language?: string; value?: string }) => (i.language || i._key) === "en")?.value ??
          keyLabel[0]?.value)
        : undefined;
      return {
        title: value || "Attribute",
        subtitle: first || "attribute",
      };
    },
  },
});

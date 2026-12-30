import { defineField, defineType } from "sanity";

export const pricing = defineType({
  name: "pricing",
  title: "Pricing",
  type: "object",
  fields: [
    defineField({
      name: "unit",
      title: "Unit",
      type: "string",
      options: {
        list: [
          { title: "Per hour (h)", value: "h" },
          { title: "Per day (day)", value: "day" },
          { title: "Per piece (pcs)", value: "pcs" },
        ],
        layout: "radio",
      },
      initialValue: "h",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "eur",
      title: "Price in EUR",
      type: "number",
      validation: (Rule) => Rule.required().min(0),
    }),
    defineField({
      name: "huf",
      title: "Price in HUF",
      type: "number",
      validation: (Rule) => Rule.required().min(0),
    }),
  ],
});

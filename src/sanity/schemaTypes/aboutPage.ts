import { defineField, defineType } from "sanity";

export const aboutPage = defineType({
  name: "aboutPage",
  title: "About Page",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Heading",
      type: "string",
      initialValue: "juse. agency",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "media",
      title: "Hero image",
      type: "mediaItem",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "body",
      title: "About text (en / fr / hu)",
      type: "internationalizedArrayText",
    }),
    defineField({
      name: "memberGroups",
      title: "Member groups",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Group label (en / fr / hu)",
              type: "internationalizedArrayString",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "names",
              title: "Names",
              type: "array",
              of: [{ type: "string" }],
              validation: (Rule) => Rule.required().min(1),
            }),
          ],
          preview: {
            select: { names: "names" },
            prepare({ names }) {
              return { title: Array.isArray(names) ? names.join(", ") : "Group" };
            },
          },
        },
      ],
    }),
  ],
  preview: {
    prepare() {
      return { title: "About Page" };
    },
  },
});

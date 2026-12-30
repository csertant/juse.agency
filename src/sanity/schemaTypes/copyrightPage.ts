import { defineField, defineType } from "sanity";

export const copyrightPage = defineType({
  name: "copyrightPage",
  title: "Copyright Page",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title (en / fr / hu)",
      type: "internationalizedArrayString",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "body",
      title: "Body text (en / fr / hu)",
      type: "internationalizedArrayText",
      description: "Separate paragraphs with a blank line.",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Copyright Page" };
    },
  },
});

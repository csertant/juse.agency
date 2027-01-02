import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "brandName",
      title: "Brand name",
      type: "string",
      initialValue: "juse.agency",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "email",
      title: "Contact email",
      type: "string",
      validation: (Rule) => Rule.required().email(),
    }),
    defineField({
      name: "instagramHandle",
      title: "Instagram display handle",
      type: "string",
      initialValue: "@ juse . agency",
    }),
    defineField({
      name: "instagramUrl",
      title: "Instagram profile URL",
      type: "url",
    }),
    defineField({
      name: "featuredProject",
      title: "Featured project (landing page)",
      type: "reference",
      to: [{ type: "project" }],
    }),
    defineField({
      name: "colophonName",
      title: "Colophon credit name",
      type: "string",
      initialValue: "tamas.csertan",
    }),
    defineField({
      name: "colophonUrl",
      title: "Colophon credit URL",
      type: "url",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Site Settings" };
    },
  },
});

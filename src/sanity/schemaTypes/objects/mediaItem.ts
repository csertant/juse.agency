import { defineField, defineType } from "sanity";
import { AlwaysRequiredField } from "../../components/RequiredField";
import {
  imageUploadDescription,
  validateImageMaxSize,
} from "../../lib/imageUploadLimit";

export const mediaItem = defineType({
  name: "mediaItem",
  title: "Media Item",
  type: "object",
  fields: [
    defineField({
      name: "kind",
      title: "Type",
      type: "string",
      options: {
        list: [
          { title: "Image", value: "image" },
          { title: "Video file (MP4)", value: "video" },
          { title: "Embed (Vimeo / YouTube URL)", value: "embed" },
        ],
        layout: "radio",
      },
      initialValue: "image",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      description: imageUploadDescription,
      components: { field: AlwaysRequiredField },
      options: { hotspot: true },
      hidden: ({ parent }) => parent?.kind !== "image",
      validation: (Rule) =>
        Rule.custom(async (value, context) => {
          const parent = context.parent as { kind?: string } | undefined;
          if (parent?.kind !== "image") {
            return true;
          }
          if (!value?.asset?._ref) {
            return "Please upload an image.";
          }
          return validateImageMaxSize(value, context);
        }),
    }),
    defineField({
      name: "videoFile",
      title: "Video file (MP4)",
      type: "file",
      options: { accept: "video/mp4,video/webm" },
      hidden: ({ parent }) => parent?.kind !== "video",
    }),
    defineField({
      name: "embedUrl",
      title: "Embed URL",
      type: "url",
      description: "Vimeo or YouTube watch/share URL.",
      hidden: ({ parent }) => parent?.kind !== "embed",
    }),
    defineField({
      name: "poster",
      title: "Poster image (optional)",
      type: "image",
      description: imageUploadDescription,
      options: { hotspot: true },
      hidden: ({ parent }) => parent?.kind === "image",
      validation: (Rule) =>
        Rule.custom(async (value, context) => {
          const parent = context.parent as { kind?: string } | undefined;
          if (parent?.kind === "image") {
            return true;
          }
          return validateImageMaxSize(value, context);
        }),
    }),
    defineField({
      name: "aspectRatio",
      title: "Aspect ratio (width / height, optional for video/embed)",
      type: "number",
      description: "For example 1.33 for 4:3, 0.75 for 3:4, 1 for square.",
      hidden: ({ parent }) => parent?.kind === "image",
    }),
    defineField({
      name: "alt",
      title: "Alt text",
      type: "internationalizedArrayString",
    }),
  ],
  preview: {
    select: {
      kind: "kind",
      media: "image",
      poster: "poster",
      embedUrl: "embedUrl",
    },
    prepare({ kind, media, poster, embedUrl }) {
      return {
        title:
          kind === "image"
            ? "Image"
            : kind === "video"
              ? "Video file"
              : embedUrl || "Embed",
        subtitle: kind,
        media: media || poster,
      };
    },
  },
});

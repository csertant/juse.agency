import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { internationalizedArray } from "sanity-plugin-internationalized-array";
import { schemaTypes } from "./src/sanity/schemaTypes";
import { structure } from "./src/sanity/structure";
import { RequiredField } from "./src/sanity/components/RequiredField";
import { StudioLayoutWithUploadGuard } from "./src/sanity/components/StudioLayoutWithUploadGuard";
import { withImageSizeLimit } from "./src/sanity/lib/imageUploadLimit";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "placeholder";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export default defineConfig({
  name: "juse-agency",
  title: "juse.agency studio",
  basePath: "/studio",
  projectId,
  dataset,
  plugins: [
    structureTool({ structure }),
    internationalizedArray({
      languages: [
        { id: "en", title: "English" },
        { id: "fr", title: "Français" },
        { id: "hu", title: "Magyar" },
      ],
      defaultLanguages: ["en"],
      fieldTypes: ["string", "text"],
    }),
  ],
  schema: {
    types: schemaTypes,
  },
  studio: {
    components: {
      layout: StudioLayoutWithUploadGuard,
    },
  },
  form: {
    components: {
      field: RequiredField,
    },
    image: {
      assetSources: (prev) => withImageSizeLimit(prev),
    },
  },
});

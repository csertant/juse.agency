import type { SchemaTypeDefinition } from "sanity";
import { mediaItem } from "./objects/mediaItem";
import { attribute } from "./objects/attribute";
import { pricing } from "./objects/pricing";
import { attributeKey } from "./attributeKey";
import { feature } from "./feature";
import { project } from "./project";
import { catalogItem } from "./catalogItem";
import { siteSettings } from "./siteSettings";
import { aboutPage } from "./aboutPage";
import { copyrightPage } from "./copyrightPage";

export const schemaTypes: SchemaTypeDefinition[] = [
  mediaItem,
  attribute,
  pricing,
  project,
  catalogItem,
  feature,
  attributeKey,
  siteSettings,
  aboutPage,
  copyrightPage,
];

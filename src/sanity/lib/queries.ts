import { groq } from "next-sanity";

const mediaProjection = /* groq */ `{
  _key,
  kind,
  aspectRatio,
  alt,
  embedUrl,
  "imageAsset": image.asset->{
    url,
    metadata {
      lqip,
      dimensions { width, height, aspectRatio }
    }
  },
  "videoUrl": videoFile.asset->url,
  "posterUrl": poster.asset->url
}`;

const attributesProjection = /* groq */ `attributes[]{
  _key,
  value,
  url,
  "keyLabel": key->label
}`;

export const SETTINGS_QUERY = groq`*[_type == "siteSettings"][0]{
  brandName,
  email,
  instagramHandle,
  instagramUrl,
  "featuredProjectSlug": featuredProject->slug.current,
  colophonName,
  colophonUrl
}`;

export const PROJECTS_QUERY = groq`*[_type == "project"] | order(date desc) {
  _id,
  "slug": slug.current,
  title,
  date,
  description,
  gallery[] ${mediaProjection},
  ${attributesProjection}
}`;

export const PROJECT_BY_SLUG_QUERY = groq`*[_type == "project" && slug.current == $slug][0]{
  _id,
  "slug": slug.current,
  title,
  date,
  description,
  gallery[] ${mediaProjection},
  ${attributesProjection}
}`;

export const FEATURES_QUERY = groq`*[_type == "feature"] | order(order asc) {
  _id,
  "slug": slug.current,
  label,
  order
}`;

export const CATALOG_QUERY = groq`*[_type == "catalogItem"] | order(code asc) {
  _id,
  code,
  "slug": slug.current,
  title,
  description,
  gallery[] ${mediaProjection},
  ${attributesProjection},
  "features": features[]->slug.current,
  pricing,
  available
}`;

export const CATALOG_BY_SLUG_QUERY = groq`*[_type == "catalogItem" && slug.current == $slug][0]{
  _id,
  code,
  "slug": slug.current,
  title,
  description,
  gallery[] ${mediaProjection},
  ${attributesProjection},
  "features": features[]->slug.current,
  pricing,
  available
}`;

export const ABOUT_QUERY = groq`*[_type == "aboutPage"][0]{
  title,
  body,
  media ${mediaProjection},
  memberGroups[]{
    _key,
    label,
    names
  }
}`;

export const COPYRIGHT_QUERY = groq`*[_type == "copyrightPage"][0]{
  title,
  body
}`;

import type { StructureResolver } from "sanity/structure";

const SINGLETON_TYPES = new Set(["siteSettings", "aboutPage", "copyrightPage"]);

export const structure: StructureResolver = (S) =>
  S.list()
    .title("juse.agency")
    .items([
      S.documentTypeListItem("project").title("Projects (Work)"),
      S.documentTypeListItem("catalogItem").title("Catalog Items"),
      S.divider(),
      S.documentTypeListItem("feature").title("Catalog Features / Filters"),
      S.documentTypeListItem("attributeKey").title("Attribute Keys (&)"),
      S.divider(),
      S.listItem()
        .title("Site Settings")
        .id("siteSettings")
        .child(
          S.document().schemaType("siteSettings").documentId("siteSettings")
        ),
      S.listItem()
        .title("About Page")
        .id("aboutPage")
        .child(S.document().schemaType("aboutPage").documentId("aboutPage")),
      S.listItem()
        .title("Copyright Page")
        .id("copyrightPage")
        .child(
          S.document().schemaType("copyrightPage").documentId("copyrightPage")
        ),
      ...S.documentTypeListItems().filter(
        (item) =>
          !SINGLETON_TYPES.has(item.getId() ?? "") &&
          !["project", "catalogItem", "feature", "attributeKey"].includes(
            item.getId() ?? ""
          )
      ),
    ]);

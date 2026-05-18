// Custom desk structure: groups Translation documents by their `section`
// field so the editor sees "Hero / About / Members / Apply / …" in the
// sidebar instead of one flat 147-document list.

import type { StructureResolver } from "sanity/structure";

const SECTIONS = [
  "Nav",
  "Hero",
  "Services",
  "About",
  "Portfolio",
  "Members",
  "Media",
  "Apply",
  "Footer",
  "LocaleSwitcher",
];

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      // Singleton — exactly one stats doc, edited in place. Forced _id keeps
      // the editor from creating a second one by accident.
      S.listItem()
        .title("Portfolio stats")
        .id("stats.main")
        .child(
          S.editor()
            .id("stats.main")
            .schemaType("stats")
            .documentId("stats.main"),
        ),
      S.listItem()
        .title("About thesis numbers")
        .id("aboutThesis.main")
        .child(
          S.editor()
            .id("aboutThesis.main")
            .schemaType("aboutThesis")
            .documentId("aboutThesis.main"),
        ),
      S.listItem()
        .title("Members")
        .child(
          S.documentTypeList("member")
            .title("Founding members")
            .defaultOrdering([{ field: "order", direction: "asc" }]),
        ),
      S.listItem()
        .title("Portfolio")
        .child(
          S.documentTypeList("portfolio")
            .title("Portfolio companies")
            .defaultOrdering([{ field: "order", direction: "asc" }]),
        ),
      S.listItem()
        .title("Founders")
        .child(
          S.documentTypeList("founder")
            .title("Founders")
            .defaultOrdering([{ field: "order", direction: "asc" }]),
        ),
      S.divider(),
      S.listItem()
        .title("Translations")
        .child(
          S.list()
            .title("By section")
            .items([
              ...SECTIONS.map((section) =>
                S.listItem()
                  .title(section)
                  .child(
                    S.documentList()
                      .title(`${section} translations`)
                      .apiVersion("2024-10-01")
                      .filter('_type == "translation" && section == $section')
                      .params({ section })
                      .defaultOrdering([{ field: "key", direction: "asc" }]),
                  ),
              ),
              S.divider(),
              S.listItem()
                .title("All translations")
                .child(
                  S.documentTypeList("translation")
                    .title("All translations")
                    .defaultOrdering([{ field: "key", direction: "asc" }]),
                ),
            ]),
        ),
    ]);

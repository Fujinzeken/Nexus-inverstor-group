// Translation: one document per translation key (e.g. "Hero.headline").
// Studio groups documents by their top-level `section` field via the
// structure builder so editors see a familiar section-by-section layout.
//
// Why one doc per key (vs. one doc per section): adding new keys requires
// no schema change — code adds them, the migration script syncs them. The
// editor UX cost (clicking into each key separately) is offset by the
// section grouping in the desk.

import { defineField, defineType } from "sanity";

export const translation = defineType({
  name: "translation",
  title: "Translation",
  type: "document",
  fields: [
    defineField({
      name: "key",
      title: "Key",
      description:
        "Full dot-path used in code (e.g. Hero.headline, Apply.directions.ai). Don't edit — code references it.",
      type: "string",
      readOnly: true,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "section",
      title: "Section",
      description: "Top-level group used for organising the Studio sidebar.",
      type: "string",
      readOnly: true,
    }),
    defineField({
      name: "en",
      title: "English",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "ru",
      title: "Russian (Русский)",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "uz",
      title: "Uzbek (O'zbekcha)",
      type: "text",
      rows: 2,
    }),
  ],
  preview: {
    select: { title: "key", section: "section", en: "en" },
    prepare({ title, section, en }) {
      return {
        title: title ?? "(no key)",
        subtitle: en
          ? en.length > 60
            ? en.slice(0, 60) + "…"
            : en
          : `(${section ?? "section"})`,
      };
    },
  },
  orderings: [
    {
      title: "Key (A→Z)",
      name: "keyAsc",
      by: [{ field: "key", direction: "asc" }],
    },
  ],
});

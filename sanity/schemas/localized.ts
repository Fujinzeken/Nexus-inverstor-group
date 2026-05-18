// Reusable localized field types: an inline object with one input per
// supported locale. Used for fields where the *text* differs per locale
// but the *structure* doesn't (portfolio descriptions, founder bios, etc).
//
// For pure translation key-value pairs we use the Translation document type
// instead — that's optimized for hundreds of strings and migrations.

import { defineField, defineType } from "sanity";

// Short single-line text (sector tag, founder role, etc).
export const localizedString = defineType({
  name: "localizedString",
  title: "Localized string",
  type: "object",
  fields: [
    defineField({ name: "en", title: "English", type: "string" }),
    defineField({ name: "ru", title: "Russian (Русский)", type: "string" }),
    defineField({ name: "uz", title: "Uzbek (O'zbekcha)", type: "string" }),
  ],
});

// Longer multi-line text (descriptions, bios).
export const localizedText = defineType({
  name: "localizedText",
  title: "Localized text",
  type: "object",
  fields: [
    defineField({ name: "en", title: "English", type: "text", rows: 4 }),
    defineField({
      name: "ru",
      title: "Russian (Русский)",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "uz",
      title: "Uzbek (O'zbekcha)",
      type: "text",
      rows: 4,
    }),
  ],
});

// Portfolio entry: one funded startup. The investor-facing cards in the
// Portfolio section render from these documents.

import { defineField, defineType } from "sanity";

export const portfolio = defineType({
  name: "portfolio",
  title: "Portfolio company",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "logo",
      title: "Logo",
      description:
        "PNG, JPG, or SVG. Displayed in a white-background tile on the card.",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "order",
      title: "Display order",
      description: "Lower numbers appear first. Original order: joymee=0, AliPos=1.",
      type: "number",
      validation: (Rule) => Rule.required().integer().min(0),
    }),
    defineField({
      name: "sector",
      title: "Sector",
      description: 'Short label shown above the name (e.g. "Real estate", "POS/ERP").',
      type: "localizedString",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "website",
      title: "Website URL",
      description: 'Full URL with protocol (e.g. "https://www.joymee.uz").',
      type: "url",
      validation: (Rule) =>
        Rule.required().uri({ scheme: ["http", "https"] }),
    }),
    defineField({
      name: "websiteLabel",
      title: "Website label",
      description: 'How the link is displayed (e.g. "www.joymee.uz").',
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      description: "1–3 sentences describing what the company does.",
      type: "localizedText",
      validation: (Rule) => Rule.required(),
    }),
  ],
  orderings: [
    {
      title: "Display order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: { title: "name", media: "logo", order: "order" },
    prepare({ title, media, order }) {
      return {
        title: title ?? "(no name)",
        subtitle: typeof order === "number" ? `#${order}` : undefined,
        media,
      };
    },
  },
});

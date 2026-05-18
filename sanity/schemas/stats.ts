// Stats: portfolio-level numbers shown in the "Club portfolio · so far"
// panel (capital deployed + startup count). Singleton — exactly one
// document, identified by a fixed _id so the editor can't accidentally
// create duplicates.

import { defineField, defineType } from "sanity";

export const stats = defineType({
  name: "stats",
  title: "Portfolio stats",
  type: "document",
  fields: [
    defineField({
      name: "deployedAmount",
      title: "Capital deployed",
      description:
        'Display string with currency prefix (e.g. "$170K", "$1.2M"). Update when a new investment closes.',
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "startupCount",
      title: "Startups backed",
      description: "Whole number; renders as zero-padded two-digit metric.",
      type: "number",
      validation: (Rule) => Rule.required().min(0).integer(),
    }),
  ],
  preview: {
    select: { amount: "deployedAmount", count: "startupCount" },
    prepare({ amount, count }) {
      return {
        title: "Portfolio stats",
        subtitle: `${amount ?? "—"} across ${count ?? "—"} startups`,
      };
    },
  },
});

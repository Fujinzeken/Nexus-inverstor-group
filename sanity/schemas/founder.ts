// Founder: one card in the About section's leadership grid.

import { defineField, defineType } from "sanity";

export const founder = defineType({
  name: "founder",
  title: "Founder",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "image",
      title: "Headshot",
      description:
        "Square or near-square headshot. Falls back to initials below if not provided.",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "initials",
      title: "Initials",
      description: "Two-letter fallback shown when no headshot is set.",
      type: "string",
      validation: (Rule) => Rule.required().min(1).max(3),
    }),
    defineField({
      name: "order",
      title: "Display order",
      type: "number",
      validation: (Rule) => Rule.required().integer().min(0),
    }),
    defineField({
      name: "role",
      title: "Role / title",
      description: 'Short line under the name (e.g. "Director · AloqaVentures").',
      type: "localizedString",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "bio",
      title: "Bio",
      description: "One paragraph summarising background and contribution.",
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
    select: { title: "name", media: "image", subtitle: "role.en" },
  },
});

// Member: one row in the founding-members marquee. Name + logo are the
// core fields; the rest are display tweaks for the marquee tile (logo box
// width, CSS scale compensation for inconsistent source crops, etc.).

import { defineField, defineType } from "sanity";

export const member = defineType({
  name: "member",
  title: "Member",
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
        "PNG, JPG, or SVG. Will be filtered to white-on-dark by the marquee unless 'No filter' is checked below.",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "order",
      title: "Display order",
      description:
        "Lower numbers appear first in the marquee. The original 16 logos were ordered 0–15.",
      type: "number",
      validation: (Rule) => Rule.required().integer().min(0),
    }),
    defineField({
      name: "wide",
      title: "Logo box width",
      description:
        "For banner-aspect wordmarks. 'Default' = 96px box. 'XL' = 128px. 'XXL' = 176px inside a widened tile. Use larger sizes for very wide logos.",
      type: "string",
      options: {
        list: [
          { title: "Default (48px)", value: "none" },
          { title: "Wide (96px)", value: "true" },
          { title: "XL (128px)", value: "xl" },
          { title: "XXL (176px, wider tile)", value: "xxl" },
        ],
        layout: "radio",
      },
      initialValue: "none",
    }),
    defineField({
      name: "scale",
      title: "CSS scale (optional)",
      description:
        'Tailwind scale class to compensate for logos with excessive built-in padding. Examples: "scale-150", "scale-[1.7]". Leave blank for most logos.',
      type: "string",
    }),
    defineField({
      name: "noFilter",
      title: "No white filter",
      description:
        "Skip the universal brightness-0/invert filter. Check this if the logo is already opaque white on transparent background.",
      type: "boolean",
      initialValue: false,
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

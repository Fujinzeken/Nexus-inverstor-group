// About thesis: the S&P 500 1995-vs-2025 stat blocks + 75% callout in the
// About section. Singleton — exactly one doc, edited in place. All fields
// are display strings (include the currency/% prefix in the value itself)
// so the editor can write "$461B", "16.6%", etc. directly.

import { defineField, defineType } from "sanity";

export const aboutThesis = defineType({
  name: "aboutThesis",
  title: "About thesis numbers",
  type: "document",
  fields: [
    defineField({
      name: "marketCap1995",
      title: "1995 market cap",
      description: 'Display string, e.g. "$461B".',
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "techShare1995",
      title: "1995 tech share",
      description: 'Display string, e.g. "16.6%".',
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "otherShare1995",
      title: "1995 other share",
      description: 'Display string, e.g. "83.4%".',
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "marketCap2025",
      title: "2025 market cap",
      description: 'Display string, e.g. "$25.5T".',
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "techShare2025",
      title: "2025 tech share",
      description: 'Display string, e.g. "91.6%".',
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "otherShare2025",
      title: "2025 other share",
      description: 'Display string, e.g. "8.4%".',
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "shiftCallout",
      title: "Shift callout figure",
      description: 'Display string for the 75% callout block, e.g. "75%".',
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    prepare() {
      return { title: "About thesis numbers" };
    },
  },
});

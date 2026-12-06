import { defineField, defineType } from "sanity";

export const weddingStory = defineType({
  name: "weddingStory",
  title: "Wedding Story",
  type: "document",
  fields: [
    defineField({
      name: "couple",
      title: "Couple Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "couple",
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "city",
      title: "City / Location",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "featured",
      title: "Feature on Home Page (Selected Stories)",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      initialValue: 1,
    }),
    defineField({
      name: "coverImage",
      title: "Cover Portrait (4:5 recommended)",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "storyNote",
      title: "Story Summary",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "gallery",
      title: "Story Gallery Photos",
      type: "array",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Alt Text",
              type: "string",
            }),
          ],
        },
      ],
    }),
  ],
  orderings: [
    {
      title: "Display Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "couple",
      subtitle: "city",
      media: "coverImage",
    },
  },
});

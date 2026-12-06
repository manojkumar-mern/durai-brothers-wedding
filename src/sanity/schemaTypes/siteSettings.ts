import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    // Studio Identity
    defineField({
      name: "studioName",
      title: "Studio Name",
      type: "string",
      initialValue: "Durai Brothers",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "studioSublabel",
      title: "Studio Sublabel",
      type: "string",
      initialValue: "Wedding Films",
    }),
    defineField({
      name: "locations",
      title: "Studio Location",
      type: "string",
      initialValue: "Salem",
    }),

    // Hero Section
    defineField({
      name: "heroEyebrow",
      title: "Hero Eyebrow",
      type: "string",
      initialValue: "Editorial Wedding Photography & Cinema",
    }),
    defineField({
      name: "heroHeadlinePrefix",
      title: "Hero Headline Prefix",
      type: "string",
      initialValue: "Timeless stories, told in",
    }),
    defineField({
      name: "heroHeadlineEmphasis",
      title: "Hero Headline Emphasis (Italic Bronze)",
      type: "string",
      initialValue: "quiet light.",
    }),
    defineField({
      name: "heroDescription",
      title: "Hero Description",
      type: "text",
      rows: 3,
      initialValue:
        "Intimate celebrations documented with fine-art restraint, honest emotion, and an enduring sense of place.",
    }),
    defineField({
      name: "heroLocationTag",
      title: "Hero Location Tag",
      type: "string",
      initialValue: "South India · Worldwide",
    }),
    defineField({
      name: "heroFrames",
      title: "Hero Slider Frames (3 Recommended)",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "image",
              title: "Photograph",
              type: "image",
              options: { hotspot: true },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "alt",
              title: "Alt Text",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "captionTitle",
              title: "Caption Title",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "captionLocation",
              title: "Location",
              type: "string",
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: {
              title: "captionTitle",
              subtitle: "captionLocation",
              media: "image",
            },
          },
        },
      ],
    }),

    // Studio Philosophy Section
    defineField({
      name: "introHeading",
      title: "Philosophy Heading",
      type: "string",
      initialValue: "Quiet observation, crafted into lasting heirlooms.",
    }),
    defineField({
      name: "introBody",
      title: "Philosophy Primary Paragraph",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "introSecondaryBody",
      title: "Philosophy Secondary Paragraph",
      type: "text",
      rows: 3,
    }),

    // Inquiry Band
    defineField({
      name: "inquiryHeading",
      title: "Inquiry Band Heading",
      type: "string",
      initialValue: "Planning your wedding?",
    }),
    defineField({
      name: "inquiryDescription",
      title: "Inquiry Band Description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "inquiryAvailabilityNote",
      title: "Inquiry Availability Note",
      type: "string",
      initialValue: "Salem · Destination Weddings Worldwide",
    }),
  ],
  preview: {
    prepare() {
      return {
        title: "Site Settings",
        subtitle: "Studio branding, hero slider & homepage copy",
      };
    },
  },
});

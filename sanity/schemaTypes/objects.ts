import { defineField, defineType } from "sanity";

// A photo with required alt text. Drag the hotspot to choose what stays in frame when it's cropped.
export const photo = defineType({
  name: "photo",
  title: "Photo",
  type: "image",
  options: { hotspot: true },
  fields: [
    defineField({
      name: "alt",
      title: "Alt text",
      type: "string",
      description: "Describe the photo for people who can't see it.",
      validation: (rule) => rule.required(),
    }),
  ],
});

// One photo, with an optional different crop for phones.
export const artPhoto = defineType({
  name: "artPhoto",
  title: "Photo",
  type: "object",
  fields: [
    defineField({ name: "desktop", title: "Photo", type: "photo", validation: (rule) => rule.required() }),
    defineField({
      name: "phone",
      title: "Phone crop",
      type: "photo",
      description: "Optional. Leave empty to use the photo above.",
    }),
  ],
  preview: { select: { media: "desktop", title: "desktop.alt" } },
});

export const link = defineType({
  name: "link",
  title: "Link",
  type: "object",
  fields: [
    defineField({ name: "label", title: "Text", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "url",
      title: "Address",
      type: "url",
      description: "A full web address, or a page on this site like /gallery.",
      validation: (rule) => rule.required().uri({ scheme: ["http", "https"], allowRelative: true }),
    }),
  ],
  preview: { select: { title: "label", subtitle: "url" } },
});

// Site links: a page ("/partners"), a home page section ("/#faq") or another website.
export const navLink = defineType({
  name: "navLink",
  title: "Link",
  type: "object",
  fields: [
    defineField({ name: "label", title: "Text", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "to",
      title: "Goes to",
      type: "string",
      description: "A page like /partners, a section like /#faq, or a full web address.",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { select: { title: "label", subtitle: "to" } },
});

import { HeartIcon } from "@sanity/icons/Heart";
import { HelpCircleIcon } from "@sanity/icons/HelpCircle";
import { ImagesIcon } from "@sanity/icons/Images";
import { defineArrayMember, defineField, defineType } from "sanity";

const headline = defineField({ name: "headline", title: "Headline", type: "string", validation: (rule) => rule.required() });

// Questions can be added, removed and dragged into a new order. The first one starts open.
export const faq = defineType({
  name: "faq",
  title: "FAQ",
  type: "document",
  icon: HelpCircleIcon,
  fields: [
    headline,
    defineField({
      name: "items",
      title: "Questions",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "question",
          fields: [
            defineField({ name: "question", title: "Question", type: "string", validation: (rule) => rule.required() }),
            defineField({
              name: "answer",
              title: "Answer",
              type: "text",
              rows: 4,
              description: "**bold** and [link text](address) work here. Write {registerUrl} for the Register link, or #discount for the group discount form.",
              validation: (rule) => rule.required(),
            }),
            defineField({ name: "linkAfter", title: "Link under the answer", type: "link" }),
          ],
          preview: { select: { title: "question", subtitle: "answer" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "FAQ" }) },
});

export const partners = defineType({
  name: "partners",
  title: "Partners",
  type: "document",
  icon: HeartIcon,
  fields: [
    headline,
    defineField({
      name: "items",
      title: "Partners",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "partner",
          fields: [
            defineField({ name: "name", title: "Name", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "url", title: "Website", type: "url", validation: (rule) => rule.required() }),
            defineField({ name: "logo", title: "Logo", type: "photo", validation: (rule) => rule.required() }),
          ],
          preview: { select: { title: "name", subtitle: "url", media: "logo" } },
        }),
      ],
    }),
    defineField({ name: "sponsorText", title: "Sponsor line", type: "string" }),
    defineField({ name: "sponsorLink", title: "Sponsor link", type: "navLink" }),
  ],
  preview: { prepare: () => ({ title: "Partners" }) },
});

export const recap = defineType({
  name: "recap",
  title: "2026 Recap",
  type: "document",
  icon: ImagesIcon,
  fields: [
    headline,
    defineField({
      name: "carousel",
      title: "Photos",
      type: "array",
      options: { layout: "grid" },
      of: [defineArrayMember({ type: "photo" })],
    }),
    defineField({ name: "links", title: "Links", type: "array", of: [defineArrayMember({ type: "link" })] }),
    defineField({ name: "newsLabel", title: "News label", type: "string" }),
    defineField({ name: "news", title: "News links", type: "array", of: [defineArrayMember({ type: "link" })] }),
  ],
  preview: { prepare: () => ({ title: "2026 Recap" }) },
});

// The 2026 photo gallery page (/gallery). Photos can be added, removed and dragged into order.
export const gallery = defineType({
  name: "gallery",
  title: "2026 Gallery",
  type: "document",
  icon: ImagesIcon,
  fields: [
    headline,
    defineField({
      name: "photos",
      title: "Photos",
      type: "array",
      options: { layout: "grid" },
      of: [
        defineArrayMember({
          type: "image",
          fields: [
            defineField({
              name: "alt",
              title: "Alt text",
              type: "string",
              description: "Optional. Photos without it are read out as \"Race photo 12 of 250\".",
            }),
          ],
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "2026 Gallery" }) },
});

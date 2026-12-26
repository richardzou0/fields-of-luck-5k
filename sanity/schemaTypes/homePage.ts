import { HomeIcon } from "@sanity/icons/Home";
import { defineArrayMember, defineField, defineType } from "sanity";

const str = (name: string, title: string, description?: string) =>
  defineField({ name, title, type: "string", description, validation: (rule) => rule.required() });
const txt = (name: string, title: string, description?: string) =>
  defineField({ name, title, type: "text", rows: 3, description, validation: (rule) => rule.required() });
const MARKUP = "**bold** and [link text](address) work here.";

// Each section of the home page, in page order. Tabs at the top of the form switch sections.
export const homePage = defineType({
  name: "homePage",
  title: "Home sections",
  type: "document",
  icon: HomeIcon,
  groups: [
    { name: "hero", title: "Hero", default: true },
    { name: "why", title: "Why" },
    { name: "weekend", title: "Race Weekend" },
    { name: "course", title: "The Course" },
    { name: "get", title: "What You Get" },
    { name: "giving", title: "Giving Back" },
    { name: "contact", title: "Contact" },
  ],
  fields: [
    defineField({
      name: "hero",
      title: "Hero",
      type: "object",
      group: "hero",
      fields: [
        str("headline", "Headline"),
        str("tagline", "Tagline"),
        defineField({ name: "phone", title: "Phone photo", type: "photo", validation: (rule) => rule.required() }),
        defineField({
          name: "videoPoster",
          title: "Desktop photo",
          type: "photo",
          description: "Shown before the video plays. Its alt text describes the video.",
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: "why",
      title: "Why",
      type: "object",
      group: "why",
      fields: [
        str("headline", "Headline"),
        txt("lead", "Lead"),
        defineField({
          name: "body",
          title: "Paragraphs",
          type: "array",
          description: MARKUP,
          of: [defineArrayMember({ type: "text", rows: 3 })],
        }),
        str("closing", "Closing line"),
      ],
    }),
    defineField({
      name: "weekend",
      title: "Race Weekend",
      type: "object",
      group: "weekend",
      fields: [
        str("headline", "Headline"),
        defineField({ name: "photo", title: "Photo", type: "artPhoto", validation: (rule) => rule.required() }),
        defineField({
          name: "pickup",
          title: "Packet pickup",
          type: "object",
          fields: [
            str("headline", "Headline"),
            defineField({
              name: "times",
              title: "Times",
              type: "array",
              of: [
                defineArrayMember({
                  type: "object",
                  name: "slot",
                  fields: [str("day", "Day"), str("time", "Time")],
                  preview: { select: { title: "day", subtitle: "time" } },
                }),
              ],
            }),
            str("address", "Address"),
            str("directionsLabel", "Directions link text"),
            defineField({ name: "directionsUrl", title: "Directions link", type: "url", validation: (rule) => rule.required() }),
            defineField({ name: "body", title: "Paragraphs", type: "array", of: [defineArrayMember({ type: "text", rows: 3 })] }),
          ],
        }),
        defineField({
          name: "raceDay",
          title: "Race day",
          type: "object",
          description: "The address comes from Race details.",
          fields: [
            str("headline", "Headline", "Shown before the date, e.g. Race day:"),
            str("dateShort", "Date"),
            defineField({
              name: "schedule",
              title: "Schedule",
              type: "array",
              of: [
                defineArrayMember({
                  type: "object",
                  name: "row",
                  fields: [str("time", "Time"), str("what", "What happens")],
                  preview: { select: { title: "time", subtitle: "what" } },
                }),
              ],
            }),
            str("directionsLabel", "Directions link text"),
            txt("note", "Note"),
          ],
        }),
      ],
    }),
    defineField({
      name: "course",
      title: "The Course",
      type: "object",
      group: "course",
      fields: [
        str("headline", "Headline"),
        defineField({ name: "photo", title: "Photo", type: "artPhoto", validation: (rule) => rule.required() }),
        txt("lead", "Lead", MARKUP),
        txt("body", "Text"),
        defineField({ name: "routeButton", title: "Route button", type: "link", validation: (rule) => rule.required() }),
        defineField({ name: "map", title: "Course map", type: "photo", validation: (rule) => rule.required() }),
      ],
    }),
    defineField({
      name: "get",
      title: "What You Get",
      type: "object",
      group: "get",
      fields: [
        defineField({
          name: "fields",
          title: "Run the fields",
          type: "object",
          fields: [str("headline", "Headline"), txt("text", "Text"), defineField({ name: "photo", title: "Photo", type: "artPhoto", validation: (rule) => rule.required() })],
        }),
        defineField({
          name: "stay",
          title: "Stay all day",
          type: "object",
          fields: [str("headline", "Headline"), txt("text", "Text"), defineField({ name: "photo", title: "Photo", type: "artPhoto", validation: (rule) => rule.required() })],
        }),
        defineField({
          name: "gear",
          title: "Take home the gear",
          type: "object",
          fields: [
            str("headline", "Headline"),
            txt("text", "Text"),
            defineField({ name: "shirt", title: "Shirt photo", type: "artPhoto", validation: (rule) => rule.required() }),
            defineField({ name: "medal", title: "Medal photo", type: "artPhoto", validation: (rule) => rule.required() }),
          ],
        }),
      ],
    }),
    defineField({
      name: "giving",
      title: "Giving Back",
      type: "object",
      group: "giving",
      fields: [str("headline", "Headline"), txt("text", "Text"), defineField({ name: "photo", title: "Photo", type: "artPhoto", validation: (rule) => rule.required() })],
    }),
    defineField({
      name: "contact",
      title: "Contact",
      type: "object",
      group: "contact",
      fields: [
        str("headline", "Headline"),
        str("text", "Text"),
        defineField({
          name: "fields",
          title: "Form labels",
          type: "object",
          fields: [str("name", "Name"), str("email", "Email"), str("message", "Message")],
        }),
        str("button", "Button text"),
        defineField({ name: "photo", title: "Photo", type: "artPhoto", validation: (rule) => rule.required() }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Home sections" }) },
});

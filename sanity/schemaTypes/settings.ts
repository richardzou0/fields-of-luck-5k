import { CogIcon } from "@sanity/icons/Cog";
import { defineArrayMember, defineField, defineType } from "sanity";

export const settings = defineType({
  name: "settings",
  title: "Site settings",
  type: "document",
  icon: CogIcon,
  groups: [
    { name: "search", title: "Search and sharing", default: true },
    { name: "menus", title: "Menus" },
    { name: "brand", title: "Logo and credits" },
  ],
  fields: [
    defineField({
      name: "tabTitle",
      title: "Home page title",
      type: "string",
      group: "search",
      description: "Shown in the browser tab and in search results.",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "partnersTabTitle", title: "Partners page title", type: "string", group: "search", validation: (rule) => rule.required() }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      group: "search",
      description: "Shown under the title in search results and when the link is shared.",
      validation: (rule) => rule.required().max(200),
    }),
    defineField({ name: "shareImage", title: "Share image", type: "photo", group: "search", description: "1200 × 630." }),
    defineField({ name: "menu", title: "Main menu", type: "array", group: "menus", of: [defineArrayMember({ type: "navLink" })] }),
    defineField({
      name: "footer",
      title: "Footer",
      type: "object",
      group: "menus",
      fields: [
        defineField({
          name: "links",
          title: "Links",
          type: "array",
          description: "Write {registerUrl} for the Register link.",
          of: [defineArrayMember({ type: "navLink" })],
        }),
        defineField({ name: "signupLabel", title: "Signup heading", type: "string" }),
        defineField({ name: "signupPlaceholder", title: "Signup field hint", type: "string" }),
        defineField({ name: "signupButton", title: "Signup button text", type: "string" }),
      ],
    }),
    defineField({ name: "logo", title: "Logo", type: "photo", group: "brand" }),
    defineField({ name: "photoCredit", title: "Photo credit", type: "string", group: "brand" }),
    defineField({ name: "copyright", title: "Copyright", type: "string", group: "brand" }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});

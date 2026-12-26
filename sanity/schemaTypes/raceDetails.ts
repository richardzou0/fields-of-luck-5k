import { CalendarIcon } from "@sanity/icons/Calendar";
import { defineField, defineType } from "sanity";

// Entered once and used everywhere they stand alone on the site.
export const raceDetails = defineType({
  name: "raceDetails",
  title: "Race details",
  type: "document",
  icon: CalendarIcon,
  fields: [
    defineField({ name: "name", title: "Race name", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "dateLong",
      title: "Race date",
      type: "string",
      description: "As it should read, e.g. Sunday, March 14, 2027",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "startISO",
      title: "Start date and time",
      type: "datetime",
      description: "For Google's event listing.",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "startTime", title: "Start time", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "venueName", title: "Venue", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "venueShort", title: "Venue and city", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "venueAddress", title: "Venue address", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "venueDirectionsUrl", title: "Venue directions link", type: "url" }),
    defineField({
      name: "registerUrl",
      title: "Register link",
      type: "url",
      description: "Race Roster page. Used by every Register button.",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "registerLabel", title: "Register button text", type: "string", validation: (rule) => rule.required() }),
  ],
  preview: { prepare: () => ({ title: "Race details" }) },
});

import { defineDocuments, defineLocations, type PresentationPluginOptions } from "sanity/presentation";

const home = { title: "Home", href: "/" };
const partnersPage = { title: "Partners", href: "/partners" };
const everywhere = defineLocations({ message: "Used on every page", locations: [home, partnersPage] });

// Where each document appears on the site, so the editor can jump between the form and the page.
export const resolve: PresentationPluginOptions["resolve"] = {
  mainDocuments: defineDocuments([
    { route: "/", filter: `_id == "homePage"` },
    { route: "/partners", filter: `_id == "partners"` },
  ]),
  locations: {
    raceDetails: everywhere,
    settings: everywhere,
    homePage: defineLocations({ locations: [home] }),
    faq: defineLocations({ locations: [home] }),
    recap: defineLocations({ locations: [home] }),
    partners: defineLocations({ locations: [home, partnersPage] }),
  },
};

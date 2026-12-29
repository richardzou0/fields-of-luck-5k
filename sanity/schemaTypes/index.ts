import { artPhoto, link, navLink, photo } from "./objects";
import { raceDetails } from "./raceDetails";
import { homePage } from "./homePage";
import { faq, gallery, partners, recap } from "./lists";
import { settings } from "./settings";

export const schemaTypes = [photo, artPhoto, link, navLink, raceDetails, homePage, faq, partners, recap, gallery, settings];

// Each of these exists once, with its type name as its ID.
export const singletons = ["raceDetails", "homePage", "faq", "partners", "recap", "gallery", "settings"];

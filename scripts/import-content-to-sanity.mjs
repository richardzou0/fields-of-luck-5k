// One-off import of the site's built-in content (content/site.ts) into Sanity, photos included.
// Run from the project folder:
//   node --env-file=.env.local scripts/import-content-to-sanity.mjs
// Needs SANITY_MIGRATION_TOKEN (an Editor token) in .env.local. Safe to re-run: it replaces
// the six documents and reuses photos that were already uploaded.

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { createClient } from "@sanity/client";
import { site } from "../content/site.ts";

const token = process.env.SANITY_MIGRATION_TOKEN;
if (!token) throw new Error("Add SANITY_MIGRATION_TOKEN to .env.local first.");

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "u1a2ilg5",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2026-12-01",
  token,
  useCdn: false,
});

const key = () => crypto.randomBytes(6).toString("hex");
const keyed = (items) => items.map((item) => ({ _key: key(), ...item }));

// Upload each photo once. Sanity also de-duplicates identical files on its side.
const uploaded = new Map();
async function upload(src) {
  if (!uploaded.has(src)) {
    const file = path.join("public", src);
    const asset = await client.assets.upload("image", fs.createReadStream(file), { filename: path.basename(file) });
    console.log(`  uploaded ${src}`);
    uploaded.set(src, asset._id);
  }
  return uploaded.get(src);
}

const photo = async (p) => ({ _type: "photo", alt: p.alt, asset: { _type: "reference", _ref: await upload(p.src) } });
const artPhoto = async (a) => ({
  _type: "artPhoto",
  desktop: await photo(a.desktop),
  ...(a.phone.src !== a.desktop.src ? { phone: await photo(a.phone) } : {}),
});
const link = (l) => ({ _type: "link", label: l.label, url: l.url });
const navLink = (l) => ({ _type: "navLink", label: l.label, to: l.to });

const { race, hero, why, weekend, course, get, giving, contact, faq, partners, recap, menu, footer } = site;

console.log("Uploading photos…");
const documents = [
  {
    _id: "raceDetails",
    _type: "raceDetails",
    ...race,
    startISO: new Date(race.startISO).toISOString(),
  },
  {
    _id: "homePage",
    _type: "homePage",
    hero: { headline: hero.headline, tagline: hero.tagline, phone: await photo(hero.phone), videoPoster: await photo(hero.videoPoster) },
    why,
    weekend: {
      headline: weekend.headline,
      photo: await artPhoto(weekend.photo),
      pickup: { ...weekend.pickup, times: keyed(weekend.pickup.times.map((t) => ({ _type: "slot", ...t }))) },
      raceDay: { ...weekend.raceDay, schedule: keyed(weekend.raceDay.schedule.map((r) => ({ _type: "row", ...r }))) },
    },
    course: {
      headline: course.headline,
      photo: await artPhoto(course.photo),
      lead: course.lead,
      body: course.body,
      routeButton: link(course.routeButton),
      map: await photo(course.map),
    },
    get: {
      fields: { headline: get.fields.headline, text: get.fields.text, photo: await artPhoto(get.fields.photo) },
      stay: { headline: get.stay.headline, text: get.stay.text, photo: await artPhoto(get.stay.photo) },
      gear: {
        headline: get.gear.headline,
        text: get.gear.text,
        shirt: await artPhoto(get.gear.shirt),
        medal: await artPhoto(get.gear.medal),
      },
    },
    giving: { headline: giving.headline, text: giving.text, photo: await artPhoto(giving.photo) },
    contact: { headline: contact.headline, text: contact.text, fields: contact.fields, button: contact.button, photo: await artPhoto(contact.photo) },
  },
  {
    _id: "faq",
    _type: "faq",
    headline: faq.headline,
    items: keyed(
      faq.items.map((q) => ({ _type: "question", question: q.question, answer: q.answer, ...(q.linkAfter ? { linkAfter: link(q.linkAfter) } : {}) })),
    ),
  },
  {
    _id: "partners",
    _type: "partners",
    headline: partners.headline,
    items: keyed(await Promise.all(partners.items.map(async (p) => ({ _type: "partner", name: p.name, url: p.url, logo: await photo(p.logo) })))),
    sponsorText: partners.sponsorText,
    sponsorLink: navLink({ label: partners.sponsorLink.label, to: partners.sponsorLink.url }),
  },
  {
    _id: "recap",
    _type: "recap",
    headline: recap.headline,
    carousel: keyed(await Promise.all(recap.carousel.map(photo))),
    links: keyed(recap.links.map(link)),
    newsLabel: recap.newsLabel,
    news: keyed(recap.news.map(link)),
  },
  {
    _id: "settings",
    _type: "settings",
    tabTitle: site.site.tabTitle,
    partnersTabTitle: site.site.partnersTabTitle,
    description: site.site.description,
    shareImage: await photo(site.site.shareImage),
    menu: keyed(menu.map(navLink)),
    footer: {
      links: keyed(footer.links.map(navLink)),
      signupLabel: footer.signupLabel,
      signupPlaceholder: footer.signupPlaceholder,
      signupButton: footer.signupButton,
    },
    logo: await photo(site.site.logo),
    photoCredit: site.site.photoCredit,
    copyright: site.site.copyright,
  },
];

console.log(`Publishing ${documents.length} documents…`);
const tx = client.transaction();
for (const doc of documents) tx.createOrReplace(doc);
await tx.commit();
console.log(`Done. ${uploaded.size} photos, ${documents.length} documents.`);

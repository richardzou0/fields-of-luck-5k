import { createImageUrlBuilder } from "@sanity/image-url";
import { stegaClean } from "next-sanity";
import { site as fallback, type Photo, type SiteContent } from "@/content/site";
import { dataset, projectId } from "@/sanity/env";
import { sanityFetch } from "@/sanity/lib/live";

// Everything the site shows comes from these seven Sanity documents.
const CONTENT_QUERY = `{
  "race": *[_id == "raceDetails"][0],
  "home": *[_id == "homePage"][0],
  "faq": *[_id == "faq"][0],
  "partners": *[_id == "partners"][0],
  "recap": *[_id == "recap"][0],
  "gallery": *[_id == "gallery"][0],
  "settings": *[_id == "settings"][0]
}`;

type Doc = Record<string, unknown> | null;
type Result = { race: Doc; home: Doc; faq: Doc; partners: Doc; recap: Doc; gallery: Doc; settings: Doc };

const images = createImageUrlBuilder({ projectId, dataset });

type SanityImage = {
  _type?: string;
  asset?: { _ref?: string };
  alt?: string;
  crop?: { top: number; bottom: number; left: number; right: number };
  hotspot?: { x: number; y: number };
};

// A Sanity image becomes the { src, width, height, alt } shape the components already use.
// Its size is read from the asset ID (image-<id>-<width>x<height>-<format>), minus any crop,
// and its hotspot becomes the CSS object-position.
function toPhoto(image: SanityImage): Photo {
  const [w, h] = (image.asset?._ref?.split("-")[2] ?? "0x0").split("x").map(Number);
  const crop = image.crop ?? { top: 0, bottom: 0, left: 0, right: 0 };
  const keepX = 1 - crop.left - crop.right;
  const keepY = 1 - crop.top - crop.bottom;
  const photo: Photo = {
    src: images.image(image).url(),
    width: Math.round(w * keepX),
    height: Math.round(h * keepY),
    alt: image.alt ?? "",
  };
  if (image.hotspot) {
    const x = ((image.hotspot.x - crop.left) / keepX) * 100;
    const y = ((image.hotspot.y - crop.top) / keepY) * 100;
    photo.position = `${x.toFixed(1)}% ${y.toFixed(1)}%`;
  }
  return photo;
}

const isImage = (v: unknown): v is SanityImage =>
  typeof v === "object" && v !== null && typeof (v as SanityImage).asset?._ref === "string";

// Walks a Sanity document: converts images, gives phone crops a fallback, and strips the
// invisible editor markers from links and dates, which are used as values, not shown as text.
function prepare(value: unknown, key = ""): unknown {
  if (typeof value === "string") return /url$|^to$|ISO$/i.test(key) ? stegaClean(value) : value;
  if (Array.isArray(value)) return value.map((item) => prepare(item));
  if (typeof value !== "object" || value === null) return value;
  if (isImage(value)) return toPhoto(value);
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(value)) out[k] = prepare(v, k);
  if ((value as { _type?: string })._type === "artPhoto") out.phone ??= out.desktop;
  return out;
}

// Use the Sanity value when it's there, otherwise the built-in content.
function or<T>(value: unknown, backup: T): T {
  if (value === undefined || value === null) return backup;
  if (Array.isArray(value) && value.length === 0) return backup;
  return value as T;
}

// In Sanity the sponsor link is a site link ({ label, to }); the components read { label, url }.
function partnersFrom(doc: Doc): SiteContent["partners"] {
  if (!doc) return fallback.partners;
  const p = doc as unknown as SiteContent["partners"] & { sponsorLink?: { label: string; to?: string; url?: string } };
  const link = p.sponsorLink;
  return {
    ...p,
    items: or(p.items, fallback.partners.items),
    sponsorLink: link ? { label: link.label, url: link.to ?? link.url ?? "/#contact" } : fallback.partners.sponsorLink,
  };
}

// One place every page gets its content from. `stega: false` is for page titles and other
// tags in <head>, which must never carry the editor's invisible markers.
export async function getContent({ stega }: { stega?: boolean } = {}): Promise<SiteContent> {
  let result: Result | null = null;
  try {
    const { data } = await sanityFetch({ query: CONTENT_QUERY, ...(stega === false ? { stega: false } : {}) });
    result = prepare(data) as Result;
  } catch (error) {
    // If Sanity can't be reached, the site still renders with the built-in content.
    console.error("Sanity fetch failed; using built-in content", error);
  }
  const race = (result?.race ?? {}) as Partial<SiteContent["race"]>;
  const home = (result?.home ?? {}) as Partial<SiteContent>;
  const settings = (result?.settings ?? {}) as Partial<SiteContent["site"]> & {
    menu?: SiteContent["menu"];
    footer?: SiteContent["footer"];
  };

  return {
    site: {
      ...fallback.site,
      tabTitle: or(settings.tabTitle, fallback.site.tabTitle),
      partnersTabTitle: or(settings.partnersTabTitle, fallback.site.partnersTabTitle),
      description: or(settings.description, fallback.site.description),
      shareImage: or(settings.shareImage, fallback.site.shareImage),
      logo: or(settings.logo, fallback.site.logo),
      photoCredit: or(settings.photoCredit, fallback.site.photoCredit),
      copyright: or(settings.copyright, fallback.site.copyright),
    },
    race: { ...fallback.race, ...race },
    menu: or(settings.menu, fallback.menu),
    hero: { ...fallback.hero, ...home.hero, video: fallback.hero.video },
    why: or(home.why, fallback.why),
    weekend: or(home.weekend, fallback.weekend),
    course: or(home.course, fallback.course),
    get: or(home.get, fallback.get),
    giving: or(home.giving, fallback.giving),
    contact: or(home.contact, fallback.contact),
    faq: or(result?.faq, fallback.faq),
    partners: partnersFrom(result?.partners ?? null),
    recap: or(result?.recap, fallback.recap),
    gallery: { ...fallback.gallery, ...(result?.gallery as Partial<SiteContent["gallery"]> | null) },
    footer: or(settings.footer, fallback.footer),
  };
}

// "{registerUrl}" in copy stands for the one Register link Jason enters.
export function fillLink(url: string, content: SiteContent) {
  return url.replace("{registerUrl}", content.race.registerUrl);
}

export function isExternal(url: string) {
  return /^https?:\/\//.test(url);
}

import { site, type SiteContent } from "@/content/site";

// One place every page gets its content from. Sanity will plug in here.
export async function getContent(): Promise<SiteContent> {
  return site;
}

// "{registerUrl}" in copy stands for the one Register link Jason enters.
export function fillLink(url: string, content: SiteContent) {
  return url.replace("{registerUrl}", content.race.registerUrl);
}

export function isExternal(url: string) {
  return /^https?:\/\//.test(url);
}

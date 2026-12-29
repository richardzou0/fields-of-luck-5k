import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { site } = await getContent();
  return [
    { url: site.url, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/partners`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${site.url}/gallery`, changeFrequency: "yearly", priority: 0.5 },
  ];
}

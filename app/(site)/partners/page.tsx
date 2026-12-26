import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { PartnersPage } from "@/components/sections/Partners";

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getContent({ stega: false });
  return {
    title: site.partnersTabTitle,
    alternates: { canonical: "/partners" },
    // Page-level openGraph replaces the layout's whole block, so the share image is repeated here.
    openGraph: {
      title: site.partnersTabTitle,
      url: "/partners",
      images: [{ url: site.shareImage.src, width: site.shareImage.width, height: site.shareImage.height, alt: site.shareImage.alt }],
    },
    twitter: { title: site.partnersTabTitle, images: [site.shareImage.src] },
  };
}

export default async function Partners() {
  const content = await getContent();
  return <PartnersPage content={content} />;
}

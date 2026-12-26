import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { PartnersPage } from "@/components/sections/Partners";

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getContent({ stega: false });
  return {
    title: site.partnersTabTitle,
    alternates: { canonical: "/partners" },
    openGraph: { title: site.partnersTabTitle, url: "/partners" },
    twitter: { title: site.partnersTabTitle },
  };
}

export default async function Partners() {
  const content = await getContent();
  return <PartnersPage content={content} />;
}

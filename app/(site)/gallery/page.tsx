import type { Metadata } from "next";
import { getContent } from "@/lib/content";
import { GalleryGrid } from "@/components/GalleryGrid";
import { headline } from "@/lib/styles";

export async function generateMetadata(): Promise<Metadata> {
  const { site, gallery } = await getContent({ stega: false });
  const title = `${gallery.headline} | Fields of Luck 5K`;
  return {
    title,
    alternates: { canonical: "/gallery" },
    // Page-level openGraph replaces the layout's whole block, so the share image is repeated here.
    openGraph: {
      title,
      url: "/gallery",
      images: [{ url: site.shareImage.src, width: site.shareImage.width, height: site.shareImage.height, alt: site.shareImage.alt }],
    },
    twitter: { title, images: [site.shareImage.src] },
  };
}

export default async function Gallery() {
  const { gallery } = await getContent();
  return (
    <section className="min-h-[calc(100svh-15rem)] px-gutter pt-10 pb-16 md:pt-section md:pb-section">
      <h1 className={`${headline} mb-8 text-partners-page md:mb-stack`}>{gallery.headline}</h1>
      <GalleryGrid photos={gallery.photos} />
    </section>
  );
}

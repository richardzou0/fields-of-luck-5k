import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "../globals.css";
import { AgentationProvider } from "@/components/AgentationProvider";
import { getContent } from "@/lib/content";
import { MenuProvider } from "@/components/Menu";
import { SiteHeader, RegisterBar } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Motion } from "@/components/Motion";
import { draftMode } from "next/headers";
import { VisualEditing } from "next-sanity/visual-editing";
import { SanityLive } from "@/sanity/lib/live";
import { PreviewBanner } from "@/components/PreviewBanner";

const sofia = localFont({
  src: "../../public/fonts/sofia-sans-latin.woff2",
  weight: "1 1000",
  variable: "--font-sofia",
  display: "swap",
});

const sofiaCondensed = localFont({
  src: "../../public/fonts/sofia-sans-extra-condensed-latin.woff2",
  weight: "1 1000",
  variable: "--font-sofia-condensed",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getContent({ stega: false });
  return {
    metadataBase: new URL(site.url),
    title: site.tabTitle,
    description: site.description,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      url: "/",
      siteName: "Fields of Luck 5K",
      title: site.tabTitle,
      description: site.description,
      images: [{ url: site.shareImage.src, width: site.shareImage.width, height: site.shareImage.height, alt: site.shareImage.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: site.tabTitle,
      description: site.description,
      images: [site.shareImage.src],
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default async function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const content = await getContent();
  const register = { url: content.race.registerUrl, label: content.race.registerLabel };

  const preview = (await draftMode()).isEnabled;

  return (
    <div className={`${sofia.variable} ${sofiaCondensed.variable} font-sans antialiased`}>
      <MenuProvider logo={content.site.logo} menu={content.menu} register={register}>
        <SiteHeader logo={content.site.logo} menu={content.menu} register={register} />
        <main id="main">{children}</main>
        <SiteFooter content={content} />
        <RegisterBar register={register} />
      </MenuProvider>
      <Motion />
      {/* Keeps pages up to date with Sanity, and powers click-to-edit in the editor's preview */}
      <SanityLive />
      {preview && (
        <>
          <VisualEditing />
          <PreviewBanner />
        </>
      )}
      <AgentationProvider />
    </div>
  );
}

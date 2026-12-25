import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { AgentationProvider } from "@/components/AgentationProvider";
import { getContent } from "@/lib/content";
import { MenuProvider } from "@/components/Menu";
import { SiteHeader, RegisterBar } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Motion } from "@/components/Motion";

const sofia = localFont({
  src: "../public/fonts/sofia-sans-latin.woff2",
  weight: "1 1000",
  variable: "--font-sofia",
  display: "swap",
});

const sofiaCondensed = localFont({
  src: "../public/fonts/sofia-sans-extra-condensed-latin.woff2",
  weight: "1 1000",
  variable: "--font-sofia-condensed",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getContent();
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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const content = await getContent();
  const register = { url: content.race.registerUrl, label: content.race.registerLabel };

  return (
    // data-scroll-behavior: when Next.js moves between pages it lands on the target section
    // directly instead of smooth-scrolling there from the top.
    <html lang="en" data-scroll-behavior="smooth" className={`${sofia.variable} ${sofiaCondensed.variable}`}>
      <body className="font-sans antialiased">
        <MenuProvider logo={content.site.logo} menu={content.menu} register={register}>
          <SiteHeader logo={content.site.logo} menu={content.menu} register={register} />
          <main id="main">{children}</main>
          <SiteFooter content={content} />
          <RegisterBar register={register} />
        </MenuProvider>
        <Motion />
        <AgentationProvider />
      </body>
    </html>
  );
}

import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";

// The editor, at /studio. Kept out of search by robots.ts and the noindex below.
export const dynamic = "force-static";

export { viewport } from "next-sanity/studio";
export const metadata = {
  title: "Edit · Fields of Luck 5K",
  robots: { index: false, follow: false },
  referrer: "same-origin" as const,
};

export default function StudioPage() {
  return <NextStudio config={config} />;
}

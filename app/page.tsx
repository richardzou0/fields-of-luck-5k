import { getContent } from "@/lib/content";
import { Hero } from "@/components/sections/Hero";
import { Why } from "@/components/sections/Why";
import { Weekend } from "@/components/sections/Weekend";
import { Course } from "@/components/sections/Course";
import { WhatYouGet } from "@/components/sections/WhatYouGet";
import { Giving } from "@/components/sections/Giving";
import { Faq } from "@/components/sections/Faq";
import { Partners } from "@/components/sections/Partners";
import { Recap } from "@/components/sections/Recap";
import { Contact } from "@/components/sections/Contact";
import type { SiteContent } from "@/content/site";

// Race details for search engines (Google's Event listing)
function eventData({ race, site }: SiteContent) {
  const [placeName, street, city, stateZip] = race.venueAddress.split(", ");
  const [region, postalCode] = (stateZip ?? "").split(" ");
  return {
    "@context": "https://schema.org",
    "@type": "SportsEvent",
    name: race.name,
    description: site.description,
    startDate: race.startISO,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    image: [new URL(site.shareImage.src, site.url).href],
    url: site.url,
    location: {
      "@type": "Place",
      name: placeName,
      address: {
        "@type": "PostalAddress",
        streetAddress: street,
        addressLocality: city,
        addressRegion: region,
        postalCode,
        addressCountry: "US",
      },
    },
    organizer: { "@type": "Organization", name: race.name, url: site.url },
    offers: { "@type": "Offer", url: race.registerUrl, availability: "https://schema.org/InStock" },
  };
}

export default async function Home() {
  const content = await getContent();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventData(content)).replace(/</g, "\\u003c") }}
      />
      <Hero content={content} />
      <Why content={content} />
      <Weekend content={content} />
      <Course content={content} />
      {/* What You Get and Giving back share this wrapper so their rows can stack */}
      <div>
        <WhatYouGet content={content} />
        <Giving content={content} />
      </div>
      <Faq content={content} />
      <Partners content={content} />
      <Recap content={content} />
      <Contact content={content} />
    </>
  );
}

import Image from "next/image";
import type { SiteContent } from "@/content/site";
import { SmartLink } from "@/components/SmartLink";
import { body, headline, textLink } from "@/lib/styles";

type Partner = SiteContent["partners"]["items"][number];

function LogoCard({ partner, large }: { partner: Partner; large?: boolean }) {
  return (
    <a
      href={partner.url}
      target="_blank"
      rel="noopener"
      className={`flex min-w-0 items-center justify-center bg-white hover:opacity-85 ${
        large ? "h-60 p-8 md:h-[clamp(18rem,27.778vw,25rem)] md:p-12" : "h-34 p-3 md:h-50 md:p-6"
      }`}
    >
      <Image
        src={partner.logo.src}
        width={partner.logo.width}
        height={partner.logo.height}
        alt={partner.logo.alt}
        sizes={large ? "360px" : "200px"}
        className={`block h-auto max-w-[86%] ${large ? "w-[16.25rem] md:w-[22.5rem]" : "w-[8.75rem] md:w-50"}`}
      />
    </a>
  );
}

// Partners on the home page
export function Partners({ content }: { content: SiteContent }) {
  const { partners } = content;
  return (
    <section
      id="partners"
      className="grid items-start gap-6 bg-pale px-gutter py-16 md:grid-cols-2 md:gap-x-split md:py-section-sm"
    >
      <h2 className={`${headline} text-partners`}>{partners.headline}</h2>
      <div>
        <div className="mb-6 grid grid-cols-2 gap-2 md:gap-4">
          {partners.items.map((partner) => (
            <LogoCard key={partner.name} partner={partner} />
          ))}
        </div>
        <p className={body}>{partners.sponsorText}</p>
        <SmartLink href={partners.sponsorLink.url} className={textLink}>
          {partners.sponsorLink.label}
        </SmartLink>
      </div>
    </section>
  );
}

// The Partners page
export function PartnersPage({ content }: { content: SiteContent }) {
  const { partners } = content;
  return (
    <section className="flex min-h-[calc(100svh-15rem)] flex-col gap-8 bg-pale px-gutter pt-10 pb-16 md:block md:pt-section md:pb-section">
      <h1 className={`${headline} text-partners-page`}>{partners.headline}</h1>
      <div className="flex flex-col gap-4 md:mt-stack md:mb-10 md:grid md:grid-cols-2 md:gap-6">
        {partners.items.map((partner) => (
          <LogoCard key={partner.name} partner={partner} large />
        ))}
      </div>
      <div className="md:flex md:flex-wrap md:items-center md:gap-x-3">
        <p className={body}>{partners.sponsorText}</p>
        <SmartLink href={partners.sponsorLink.url} className={`${textLink} md:text-[1.25rem]`}>
          {partners.sponsorLink.label}
        </SmartLink>
      </div>
    </section>
  );
}

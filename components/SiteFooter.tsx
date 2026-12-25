import type { SiteContent } from "@/content/site";
import { fillLink } from "@/lib/content";
import { SmartLink } from "@/components/SmartLink";
import { SignupForm } from "@/components/Forms";

export function SiteFooter({ content }: { content: SiteContent }) {
  const { footer, site } = content;
  return (
    <footer className="bg-ink text-white">
      <div className="grid gap-8 px-gutter pt-12 md:grid-cols-2 md:gap-x-0 md:px-0 md:pt-[clamp(3rem,5vw,5.75rem)] md:pb-[clamp(2.5rem,3.889vw,4.5rem)]">
        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-x-4 gap-y-1 md:flex md:flex-wrap md:content-start md:gap-x-[clamp(1.25rem,1.944vw,2.25rem)] md:gap-y-2 md:pr-col md:pl-gutter"
        >
          {footer.links.map((link) => (
            <SmartLink
              key={link.label}
              href={fillLink(link.to, content)}
              className="flex min-h-11 items-center justify-self-start font-display text-footer-link leading-none font-black tracking-[-0.005em] uppercase line-hover [--line-y:2px]"
            >
              {link.label}
            </SmartLink>
          ))}
        </nav>
        <div className="md:pr-gutter md:pl-col">
          <SignupForm label={footer.signupLabel} placeholder={footer.signupPlaceholder} button={footer.signupButton} />
        </div>
      </div>
      <div className="flex justify-between gap-4 px-gutter pt-8 pb-10 text-small leading-[1.5] text-sage md:pt-0">
        <span className="whitespace-nowrap">{site.copyright}</span>
        <span className="text-right">{site.photoCredit}</span>
      </div>
    </footer>
  );
}

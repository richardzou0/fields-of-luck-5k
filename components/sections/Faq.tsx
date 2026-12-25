import type { SiteContent } from "@/content/site";
import { RichText } from "@/components/RichText";
import { headline, textLink } from "@/lib/styles";
import { FaqMotion } from "@/components/FaqMotion";

export function Faq({ content }: { content: SiteContent }) {
  const { faq, race } = content;
  return (
    <section id="faq" className="grid items-start gap-6 px-gutter py-16 md:grid-cols-2 md:gap-x-split md:py-section">
      <h2 className={`${headline} text-display md:sticky md:top-[7.5rem]`}>{faq.headline}</h2>
      <div className="border-b-2 border-ink">
        {faq.items.map((item, i) => (
          <details key={item.question} open={i === 0} className="group border-t-2 border-ink">
            <summary className="grid min-h-16 cursor-pointer grid-cols-[minmax(0,1fr)_1.25rem] items-center gap-4 py-2.5 text-[1.25rem] leading-[1.25] font-bold">
              {item.question}
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2.5">
                <path d="M1 10h18" />
                <path
                  d="M10 1v18"
                  className="origin-center transition-transform duration-300 [transform-box:fill-box] group-open:scale-y-0 group-data-closing:scale-y-100 motion-reduce:transition-none"
                />
              </svg>
            </summary>
            <p className="pr-9 pb-6 text-answer leading-[1.5]">
              <RichText text={item.answer} registerUrl={race.registerUrl} />
            </p>
            {item.linkAfter && (
              <div className="-mt-4 mb-4">
                <a href={item.linkAfter.url} target="_blank" rel="noopener" className={textLink}>
                  {item.linkAfter.label}
                </a>
              </div>
            )}
          </details>
        ))}
      </div>
      <FaqMotion />
    </section>
  );
}

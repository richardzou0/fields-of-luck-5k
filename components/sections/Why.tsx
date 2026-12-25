import type { SiteContent } from "@/content/site";
import { RichText } from "@/components/RichText";
import { body, headline } from "@/lib/styles";

export function Why({ content }: { content: SiteContent }) {
  const { why, race } = content;
  return (
    <section id="why" className="bg-pink px-gutter py-16 md:py-[clamp(4rem,7.222vw,8rem)]">
      <h2 className={`${headline} text-why`}>{why.headline}</h2>
      <div className="mt-6 grid gap-6 md:mt-stack md:grid-cols-2 md:gap-x-split">
        <p className="text-lead leading-[1.4] font-bold text-pretty md:leading-[1.35]">{why.lead}</p>
        <div className="flex flex-col gap-6">
          {why.body.map((text) => (
            <p key={text} className={body}>
              <RichText text={text} registerUrl={race.registerUrl} />
            </p>
          ))}
        </div>
      </div>
      <p className={`${headline} mt-10 text-closing md:mt-[clamp(3.25rem,5vw,5.75rem)]`}>{why.closing}</p>
    </section>
  );
}

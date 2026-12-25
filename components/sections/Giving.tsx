import type { SiteContent } from "@/content/site";
import { ArtImage } from "@/components/ArtImage";
import { headline } from "@/lib/styles";

export function Giving({ content }: { content: SiteContent }) {
  const { giving } = content;
  return (
    <section id="giving" className="relative bg-pink md:z-[3] md:grid md:grid-cols-2">
      <div className="flex flex-col justify-center gap-6 px-gutter py-16 md:gap-7 md:pr-col">
        <h2 className={`${headline} text-display`}>{giving.headline}</h2>
        <p className="text-giving leading-[1.35] font-bold text-pretty">{giving.text}</p>
      </div>
      <div className="relative aspect-square overflow-hidden md:aspect-auto md:min-h-[clamp(30rem,47.222vw,54.5rem)]">
        <ArtImage photo={giving.photo} sizes="(min-width: 768px) 50vw, 100vw" drift className="md:object-[50%_40%]" />
      </div>
    </section>
  );
}

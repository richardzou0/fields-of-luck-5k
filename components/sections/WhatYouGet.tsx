import type { SiteContent } from "@/content/site";
import { ArtImage } from "@/components/ArtImage";
import { headline, photoFade } from "@/lib/styles";
import { HorizontalSwipe } from "@/components/HorizontalSwipe";

// `after` is shown as the last slide (Giving back), so all three rows swipe as one.
export function WhatYouGet({ content, after }: { content: SiteContent; after?: React.ReactNode }) {
  const { fields, stay, gear } = content.get;

  return (
    <section id="get">
      {/* Run the fields: white text low on the photo */}
      <div className="relative flex min-h-[640px] flex-col justify-end overflow-hidden text-white md:min-h-[clamp(36rem,55.556vw,64rem)]">
        <ArtImage photo={fields.photo} sizes="100vw" drift />
        <div
          className={`relative grid gap-3.5 px-gutter pt-[200px] pb-8 md:grid-cols-2 md:items-end md:gap-x-split md:pt-[clamp(7.5rem,11.806vw,13.5rem)] md:pb-[clamp(2.5rem,3.889vw,4.5rem)] ${photoFade}`}
        >
          <h2 className={`${headline} text-feature`}>{fields.headline}</h2>
          <p className="text-get leading-[1.5] text-pretty">{fields.text}</p>
        </div>
      </div>

      <HorizontalSwipe ids={[undefined, undefined, "giving"]}>
        {/* Stay all day: yellow panel left, photo right */}
        <div className="md:grid md:grid-cols-2">
          <div className="flex flex-col justify-center gap-3.5 bg-yellow px-gutter py-12 md:gap-5 md:pr-col">
            <h2 className={`${headline} text-feature`}>{stay.headline}</h2>
            <p className="text-get leading-[1.5] text-pretty">{stay.text}</p>
          </div>
          <div className="relative aspect-[390/420] overflow-hidden md:aspect-auto md:min-h-[clamp(28rem,43.056vw,50rem)]">
            <ArtImage photo={stay.photo} sizes="(min-width: 768px) 50vw, 100vw" drift className="object-[50%_20%] md:object-[50%_30%]" />
          </div>
        </div>

        {/* Take home the gear: shirt and medal photos left, white panel right */}
        <div className="grid grid-cols-2 bg-white md:grid-cols-4">
          <div className="col-span-2 flex flex-col justify-center gap-3.5 px-gutter py-12 md:order-last md:gap-5 md:pl-col">
            <h2 className={`${headline} text-gear`}>{gear.headline}</h2>
            <p className="text-body leading-[1.5] text-pretty">{gear.text}</p>
          </div>
          <div className="relative aspect-[3/4] overflow-hidden md:aspect-auto md:min-h-[clamp(28rem,43.056vw,50rem)]">
            <ArtImage photo={gear.shirt} sizes="(min-width: 768px) 25vw, 50vw" />
          </div>
          <div className="relative aspect-[3/4] overflow-hidden md:aspect-auto md:min-h-[clamp(28rem,43.056vw,50rem)]">
            <ArtImage photo={gear.medal} sizes="(min-width: 768px) 25vw, 50vw" className="object-left md:object-[45%_50%]" />
          </div>
        </div>
        {after}
      </HorizontalSwipe>
    </section>
  );
}

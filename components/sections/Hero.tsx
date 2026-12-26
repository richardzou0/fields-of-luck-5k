import { getImageProps } from "next/image";
import type { SiteContent } from "@/content/site";
import { display, registerButton, VIDEO_MEDIA } from "@/lib/styles";
import { HeroVideo } from "@/components/HeroVideo";

export function Hero({ content }: { content: SiteContent }) {
  const { hero, race } = content;
  // "Sunday, March 14, 2027" shows as "Sunday" over "March 14, 2027" on phones and tablets,
  // and "Sunday March 14, 2027" on one line on desktop.
  const [weekday, ...restOfDate] = race.dateLong.split(", ");

  const {
    props: { srcSet: wide },
  } = getImageProps({ src: hero.videoPoster.src, width: hero.videoPoster.width, height: hero.videoPoster.height, alt: "", sizes: "100vw" });
  const {
    props: { srcSet: tall, ...rest },
  } = getImageProps({ src: hero.phone.src, width: hero.phone.width, height: hero.phone.height, alt: hero.phone.alt, sizes: "100vw" });

  return (
    <section id="home" className="relative flex min-h-[max(600px,100svh)] flex-col">
      {/* The desktop header turns white once this point scrolls away */}
      <div data-hero-top aria-hidden="true" className="absolute top-10 left-0 size-px" />
      <div className="relative flex-1 overflow-hidden">
        <picture>
          <source media={VIDEO_MEDIA} srcSet={wide} />
          <source srcSet={tall} />
          <img
            {...rest}
            alt={hero.phone.alt}
            loading="eager"
            fetchPriority="high"
            // A hotspot chosen in Sanity overrides the top-aligned crop, separately for each photo.
            style={{ "--focus-phone": hero.phone.position, "--focus-wide": hero.videoPoster.position } as React.CSSProperties}
            className={`absolute inset-0 size-full object-cover object-top ${hero.phone.position ? "[object-position:var(--focus-phone)]" : ""} ${
              hero.videoPoster.position ? "[@media(min-width:1024px)_and_(orientation:landscape)]:[object-position:var(--focus-wide)]!" : ""
            }`}
          />
        </picture>
        <HeroVideo src={hero.video} label={hero.videoPoster.alt} />
        <div className="relative px-gutter pt-[4.25rem] nav:pt-[5.375rem]">
          <h1
            className={`${display} -ml-[0.03em] text-hero leading-[0.82] text-balance nav:text-hero-wide nav:whitespace-nowrap`}
          >
            {hero.headline}
          </h1>
        </div>
      </div>

      <div className="bg-white px-gutter pt-5 pb-2.5 nav:grid nav:grid-cols-2 nav:items-end nav:px-0 nav:py-7">
        <div className="nav:pr-col nav:pl-gutter">
          <p className="mb-2 text-tagline leading-[1.2] font-bold">{hero.tagline}</p>
          <p className={`${display} text-date leading-[0.95] nav:leading-[0.88] nav:whitespace-nowrap`}>
            {weekday}
            <br className="nav:hidden" />
            <span className="hidden nav:inline"> </span>
            {restOfDate.join(", ")}
          </p>
        </div>
        <div className="nav:flex nav:items-end nav:justify-between nav:gap-6 nav:pr-gutter nav:pl-col">
          <p className="mt-1.5 mb-4 text-[1.125rem] leading-[1.3] nav:m-0 nav:text-[1.25rem] nav:leading-[1.35]">
            {race.startTime}
            <span className="nav:hidden"> · </span>
            <br className="hidden nav:inline" />
            {race.venueShort}
          </p>
          <a
            data-hero
            href={race.registerUrl}
            target="_blank"
            rel="noopener"
            className={`${registerButton} text-button md:inline-flex md:px-11 nav:mb-2 nav:text-[1.25rem]`}
          >
            {race.registerLabel}
          </a>
        </div>
      </div>
    </section>
  );
}

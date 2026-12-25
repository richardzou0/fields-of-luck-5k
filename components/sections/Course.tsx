import Image from "next/image";
import type { SiteContent } from "@/content/site";
import { ArtImage } from "@/components/ArtImage";
import { RichText } from "@/components/RichText";
import { body, headline, outlineButton, photoFade } from "@/lib/styles";

export function Course({ content }: { content: SiteContent }) {
  const { course, race } = content;

  return (
    <section id="course">
      <div className="relative flex min-h-[560px] flex-col justify-end overflow-hidden text-white md:min-h-[clamp(36rem,55.556vw,64rem)]">
        <ArtImage photo={course.photo} sizes="100vw" drift className="md:object-[50%_40%]" />
        <div className={`relative px-gutter pt-[200px] pb-8 md:pt-[clamp(7.5rem,11.806vw,13.5rem)] md:pb-[clamp(2.5rem,3.889vw,4.5rem)] ${photoFade}`}>
          <h2 className={`${headline} text-display whitespace-nowrap max-md:text-[min(5.25rem,19.5vw)]`}>{course.headline}</h2>
        </div>
      </div>

      <div className="grid items-start gap-12 px-gutter pt-10 pb-16 md:grid-cols-2 md:gap-x-split md:pt-section-sm md:pb-section">
        <div className="flex flex-col gap-5">
          <p className="text-course-lead leading-[1.35] text-pretty">
            <RichText text={course.lead} registerUrl={race.registerUrl} />
          </p>
          <p className={body}>{course.body}</p>
          <a
            href={course.routeButton.url}
            target="_blank"
            rel="noopener"
            className={`${outlineButton} md:mt-2 md:self-start`}
          >
            {course.routeButton.label}
          </a>
        </div>

        <div className="md:w-[min(100%,calc((100svh-150px)*0.8))]">
          <Image
            src={course.map.src}
            width={course.map.width}
            height={course.map.height}
            alt={course.map.alt}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="block aspect-[4/5] h-auto w-full border border-sage"
          />
        </div>
      </div>
    </section>
  );
}

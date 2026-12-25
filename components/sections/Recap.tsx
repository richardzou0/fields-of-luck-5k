import { getImageProps } from "next/image";
import type { SiteContent } from "@/content/site";
import { RecapCarousel } from "@/components/RecapCarousel";
import { body, textLink } from "@/lib/styles";

export function Recap({ content }: { content: SiteContent }) {
  const { recap } = content;

  // Clips show a resized still until they start playing.
  const items = recap.carousel.map((item) => ({
    ...item,
    poster: item.video ? getImageProps({ ...item, sizes: "400px" }).props.src : undefined,
  }));

  return (
    <section id="recap">
      <RecapCarousel headline={recap.headline} items={items} />

      <div className="flex flex-col items-start gap-2 px-gutter pt-6 pb-16 md:grid md:grid-cols-2 md:items-center md:gap-x-split md:gap-y-0 md:pt-[clamp(1.5rem,2.5vw,2.875rem)] md:pb-[clamp(4rem,6.111vw,7rem)]">
        <div className="flex flex-col items-start md:flex-row md:flex-wrap md:gap-x-10">
          {recap.links.map((link) => (
            <a key={link.url} href={link.url} target="_blank" rel="noopener" className={`${textLink} text-link-lg [--line-y:4px]`}>
              {link.label}
            </a>
          ))}
        </div>
        <div className="mt-4 md:mt-0 md:flex md:flex-wrap md:items-center md:gap-x-6">
          <p className={`${body} font-bold`}>{recap.newsLabel}</p>
          <div className="flex flex-wrap gap-x-6">
            {recap.news.map((link) => (
              <a key={link.url} href={link.url} target="_blank" rel="noopener" className={textLink}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

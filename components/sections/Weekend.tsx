import type { SiteContent } from "@/content/site";
import { ArtImage } from "@/components/ArtImage";
import { body, display, headline, textLink } from "@/lib/styles";

export function Weekend({ content }: { content: SiteContent }) {
  const { weekend, race } = content;
  const { pickup, raceDay } = weekend;

  return (
    <section id="weekend">
      <div className="relative aspect-[6/5] overflow-hidden md:aspect-[2/1]">
        <ArtImage photo={weekend.photo} sizes="100vw" drift className="md:object-[50%_62%]" />
      </div>

      <div className="px-gutter py-16 md:py-section">
        <h2 className={`${headline} text-display`}>{weekend.headline}</h2>

        <div className="mt-7 grid gap-16 md:mt-stack md:grid-cols-2 md:gap-x-split">
          {/* Packet pickup */}
          <div className="flex flex-col gap-7 md:gap-6">
            <h3 className={`${headline} text-h3`}>{pickup.headline}</h3>
            <dl className="border-b-2 border-ink">
              {pickup.times.map((slot) => (
                <div key={slot.day} className="border-t-2 border-ink py-4 md:py-5">
                  <dt className="text-[1.125rem] font-bold md:text-[1.25rem]">{slot.day}</dt>
                  <dd className={`${display} mt-1 text-slot leading-none md:mt-1.5`}>{slot.time}</dd>
                </div>
              ))}
            </dl>
            <div>
              <p className={body}>{pickup.address}</p>
              <a href={pickup.directionsUrl} target="_blank" rel="noopener" className={textLink}>
                {pickup.directionsLabel}
              </a>
            </div>
            {pickup.body.map((text) => (
              <p key={text} className={body}>
                {text}
              </p>
            ))}
          </div>

          {/* Race day. On phones the address comes before the schedule. */}
          <div className="flex flex-col gap-6">
            <h3 className={`${headline} text-h3`}>
              {raceDay.headline}
              <br className="md:hidden" /> {raceDay.dateShort}
            </h3>
            <dl className="order-last border-b-2 border-ink md:order-none">
              {raceDay.schedule.map((row) => (
                <div
                  key={row.time}
                  className="grid grid-cols-[9.125rem_minmax(0,1fr)] items-baseline gap-4 border-t-2 border-ink py-3.5 md:grid-cols-[clamp(9.125rem,13.2vw,11.875rem)_minmax(0,1fr)] md:gap-6 md:py-5"
                >
                  <dt className={`${display} text-time leading-none whitespace-nowrap`}>{row.time}</dt>
                  <dd className="text-body leading-[1.35]">{row.what}</dd>
                </div>
              ))}
            </dl>
            <div>
              <p className={body}>{race.venueAddress}</p>
              <a href={race.venueDirectionsUrl} target="_blank" rel="noopener" className={textLink}>
                {raceDay.directionsLabel}
              </a>
            </div>
            <p className={body}>{raceDay.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

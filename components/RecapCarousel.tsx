"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { RecapItem } from "@/content/site";
import { display } from "@/lib/styles";

type Item = RecapItem & { poster?: string };

const itemClass = "block h-[25rem] w-auto flex-none snap-start object-cover md:h-[clamp(25rem,38.889vw,44.75rem)]";

// Photos are 3:4 on phones. Landscape photos widen to 3:2 from 768 px up. Clips stay 9:16.
const shape = (item: Item) =>
  item.video ? "aspect-[9/16]" : item.width > item.height ? "aspect-[3/4] md:aspect-[3/2]" : "aspect-[3/4]";

export function RecapCarousel({ headline, items }: { headline: string; items: Item[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const updateArrows = useCallback(() => {
    const t = track.current;
    if (!t) return;
    setAtStart(t.scrollLeft < 4);
    setAtEnd(t.scrollLeft > t.scrollWidth - t.clientWidth - 4);
  }, []);

  useEffect(() => {
    updateArrows();
    addEventListener("resize", updateArrows);
    return () => removeEventListener("resize", updateArrows);
  }, [updateArrows]);

  // With a mouse or trackpad the row is not a native scroller (see the class list below), so
  // the browser never hands a page scroll to it. Mostly-sideways wheel and trackpad movement
  // moves the photos; anything mostly up or down is left alone and scrolls the page.
  useEffect(() => {
    const t = track.current;
    if (!t || !matchMedia("(pointer: fine)").matches) return;
    const onWheel = (e: WheelEvent) => {
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? t.clientWidth : 1;
      const dx = (e.deltaX || (e.shiftKey ? e.deltaY : 0)) * unit;
      const dy = e.shiftKey ? 0 : e.deltaY * unit;
      if (Math.abs(dx) <= Math.abs(dy)) return;
      e.preventDefault();
      t.scrollLeft += dx;
    };
    t.addEventListener("wheel", onWheel, { passive: false });
    return () => t.removeEventListener("wheel", onWheel);
  }, []);

  // Clips play silently, only while they're on screen, and never with reduced motion on.
  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    // A clip only starts once it has stayed on screen for a moment, so scrolling
    // past the row doesn't set off every download at once.
    const clips = [...(track.current?.querySelectorAll("video") ?? [])];
    const waits = new Map<HTMLVideoElement, number>();
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const v = e.target as HTMLVideoElement;
          clearTimeout(waits.get(v));
          if (e.isIntersecting && !still.matches) {
            waits.set(v, window.setTimeout(() => v.play().catch(() => {}), 600));
          } else {
            v.pause();
          }
        }),
      { threshold: 0.6 },
    );
    clips.forEach((v) => io.observe(v));
    return () => {
      io.disconnect();
      waits.forEach((id) => clearTimeout(id));
    };
  }, []);

  function step(direction: 1 | -1) {
    const t = track.current;
    if (!t) return;
    const instant = matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.scrollBy({ left: t.clientWidth * 0.7 * direction, behavior: instant ? "instant" : "smooth" });
  }

  // Left and right arrow keys move the row when it has keyboard focus.
  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    step(e.key === "ArrowRight" ? 1 : -1);
  }

  const arrowClass =
    "flex size-14 cursor-pointer items-center justify-center rounded-[4px] border-2 border-ink bg-white button-motion enabled:hover:bg-ink enabled:hover:text-white disabled:cursor-default disabled:opacity-30";

  return (
    <>
      <div className="flex items-end justify-between gap-6 px-gutter pt-16 pb-8 md:pt-section md:pb-[clamp(2.25rem,3.333vw,3.75rem)]">
        <h2 className={`${display} text-recap leading-[0.9] whitespace-nowrap md:text-recap-wide md:leading-[0.88]`}>{headline}</h2>
        <div className="hidden gap-2 md:flex">
          <button type="button" aria-label="Previous photos" disabled={atStart} onClick={() => step(-1)} className={arrowClass}>
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M20 12H5M11 5l-7 7 7 7" />
            </svg>
          </button>
          <button type="button" aria-label="Next photos" disabled={atEnd} onClick={() => step(1)} className={arrowClass}>
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M4 12h15M13 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={track}
        onScroll={updateArrows}
        onKeyDown={onKeyDown}
        tabIndex={0}
        role="group"
        aria-label="2026 photos and videos"
        className="flex snap-x snap-proximity gap-2 overflow-x-auto scroll-px-gutter px-gutter [scrollbar-width:none] pointer-fine:snap-none pointer-fine:overflow-hidden md:gap-4 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item) =>
          item.video ? (
            <video
              key={item.src}
              src={item.video}
              poster={item.poster}
              muted
              loop
              playsInline
              preload="none"
              aria-label={item.alt}
              className={`${itemClass} ${shape(item)}`}
            />
          ) : (
            <Image
              key={item.src}
              src={item.src}
              width={item.width}
              height={item.height}
              alt={item.alt}
              sizes={item.width > item.height ? "(min-width: 768px) 58vw, 300px" : "(min-width: 768px) 29vw, 300px"}
              className={`${itemClass} ${shape(item)}`}
            />
          ),
        )}
      </div>
    </>
  );
}

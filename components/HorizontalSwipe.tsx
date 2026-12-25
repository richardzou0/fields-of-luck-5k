"use client";

import { Children, useEffect, useRef, useSyncExternalStore } from "react";

// From 768 px up (and unless reduced motion is on) the slides pin under the header and slide
// in sideways as the page scrolls down. Otherwise, and before JavaScript runs, they stack.
const WIDE = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";

function useWide() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = matchMedia(WIDE);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => matchMedia(WIDE).matches,
    () => false,
  );
}

export function HorizontalSwipe({ children, ids }: { children: React.ReactNode; ids: (string | undefined)[] }) {
  const slides = Children.toArray(children);
  const outer = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const active = useWide();

  useEffect(() => {
    if (!active) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const o = outer.current, s = stage.current, t = track.current;
      if (!o || !s || !t) return;
      const top = parseFloat(getComputedStyle(s).top) || 0;
      const travel = o.offsetHeight - s.offsetHeight;
      const p = Math.min(1, Math.max(0, (top - o.getBoundingClientRect().top) / travel));
      t.style.transform = `translate3d(${(-p * (slides.length - 1) * s.clientWidth).toFixed(1)}px, 0, 0)`;
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [active, slides.length]);

  if (!active) {
    return (
      <div>
        {slides.map((slide, i) => (
          <div key={i}>
            {ids[i] && <div id={ids[i]} />}
            {slide}
          </div>
        ))}
      </div>
    );
  }

  // Each slide gets one screen of scrolling. Anchors sit where their slide is fully in view.
  return (
    <div
      ref={outer}
      className="relative [--head:0px] nav:[--head:5rem]"
      style={{ height: `calc(100svh - var(--head) + ${slides.length - 1} * 100svh)` }}
    >
      {ids.map((id, i) =>
        id ? <div key={id} id={id} aria-hidden="true" className="absolute left-0 h-px w-px" style={{ top: `calc(${i} * 100svh)` }} /> : null,
      )}
      <div ref={stage} className="sticky top-(--head) h-[calc(100svh-var(--head))] overflow-hidden">
        <div ref={track} className="flex h-full will-change-transform">
          {slides.map((slide, i) => (
            <div key={i} className="h-full w-full shrink-0 overflow-hidden [&>*]:h-full">
              {slide}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

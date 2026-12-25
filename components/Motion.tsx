"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Section headlines rise into place once, and the large photos (marked data-drift)
// drift slightly slower than the page. Nothing moves with reduced motion on.
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let heads: HTMLElement[] = [];
    let photos: HTMLElement[] = [];
    let frame = 0;

    // All measuring happens before any writing, so the browser lays the page out once per frame.
    function update() {
      frame = 0;
      const tall = innerHeight;
      const headBoxes = heads.map((h) => h.getBoundingClientRect());
      const photoBoxes = photos.map((p) => p.parentElement?.getBoundingClientRect());
      heads = heads.filter((h, i) => {
        const r = headBoxes[i];
        if (r.top - r.height * 1.08 > tall * 0.85) return true;
        h.classList.add("up");
        h.classList.remove("rise");
        return false;
      });
      photos.forEach((p, i) => {
        const box = photoBoxes[i];
        if (!box || box.bottom < -200 || box.top > tall + 200) return;
        const at = Math.max(-1, Math.min(1, (box.top + box.height / 2 - tall / 2) / ((tall + box.height) / 2)));
        p.style.transform = `translate3d(0, ${(-at * 5.5).toFixed(2)}%, 0) scale(1.12)`;
      });
    }
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };

    function setup() {
      heads.forEach((h) => h.classList.remove("rise"));
      photos.forEach((p) => (p.style.transform = ""));
      heads = [];
      photos = [];
      if (still.matches) return;
      photos = [...document.querySelectorAll<HTMLElement>("main img[data-drift]")];
      heads = [...document.querySelectorAll<HTMLElement>("main section h2")].filter(
        (h) => h.getBoundingClientRect().top > innerHeight * 0.85,
      );
      heads.forEach((h) => h.classList.add("rise"));
      update();
    }

    setup();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    still.addEventListener("change", setup);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      still.removeEventListener("change", setup);
      heads.forEach((h) => h.classList.remove("rise"));
    };
  }, [pathname]);

  return null;
}

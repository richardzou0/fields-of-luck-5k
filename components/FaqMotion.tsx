"use client";

import { useEffect } from "react";

// FAQ answers slide open and closed. The questions are plain <details>, so they still
// open and close without JavaScript or with reduced motion on, just without the slide.
export function FaqMotion() {
  useEffect(() => {
    const items = [...document.querySelectorAll<HTMLDetailsElement>("#faq details")];
    const running = new Map<HTMLDetailsElement, Animation>();

    function onClick(e: MouseEvent) {
      const details = (e.currentTarget as HTMLElement).parentElement as HTMLDetailsElement;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();

      const summary = e.currentTarget as HTMLElement;
      const from = details.offsetHeight;
      running.get(details)?.cancel();

      const closing = details.open && details.dataset.closing === undefined;
      if (closing) {
        details.dataset.closing = "";
      } else {
        delete details.dataset.closing;
        details.open = true;
      }
      const border = details.offsetHeight - details.clientHeight;
      const to = closing ? summary.offsetHeight + border : details.offsetHeight;

      details.style.overflow = "hidden";
      const anim = details.animate({ height: [`${from}px`, `${to}px`] }, { duration: 320, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" });
      running.set(details, anim);
      anim.onfinish = () => {
        if (closing) details.open = false;
        delete details.dataset.closing;
        details.style.overflow = "";
        running.delete(details);
      };
    }

    const summaries = items.map((d) => d.querySelector("summary")!);
    summaries.forEach((s) => s.addEventListener("click", onClick));
    return () => summaries.forEach((s) => s.removeEventListener("click", onClick));
  }, []);

  return null;
}

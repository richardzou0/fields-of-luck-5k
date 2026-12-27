"use client";

import { useEffect } from "react";

// A section link puts "#faq" (etc.) in the address. Once the visitor scrolls away from that
// section, the address goes back to the plain page, so it doesn't name a section they've left.
export function SectionAddress() {
  useEffect(() => {
    let hash = "";
    let arrived = false;
    function onScroll() {
      if (location.hash !== hash) {
        hash = location.hash;
        arrived = false;
      }
      const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!target) return;
      // The section counts as "here" while it sits under the header, or when the page
      // is scrolled to the bottom and it can't rise any higher (Contact).
      const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const { top, bottom } = target.getBoundingClientRect();
      const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      const here = (top <= offset + 120 && bottom > offset) || (atBottom && top < innerHeight);
      // Wait until the scroll to the section has landed before watching for leaving it
      if (here) arrived = true;
      else if (arrived) {
        history.replaceState(history.state, "", location.pathname + location.search);
        hash = "";
      }
    }
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return null;
}

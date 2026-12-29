"use client";

import Image, { type ImageLoader } from "next/image";
import { useRef, useState } from "react";
import type { Photo } from "@/content/site";

// Gallery photos are resized by Sanity's image service, sized to each screen.
const sanityLoader: ImageLoader = ({ src, width, quality }) =>
  `${src}${src.includes("?") ? "&" : "?"}w=${width}&q=${quality ?? 75}&auto=format`;

const arrowClass =
  "flex size-14 cursor-pointer items-center justify-center rounded-[4px] border-2 border-white text-white button-motion hover:bg-white hover:text-ink";

// Square thumbnails in race order. Clicking one opens it full size, with arrows
// (and arrow keys or a swipe) to move through the rest.
export function GalleryGrid({ photos }: { photos: Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const swipeStart = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const total = photos.length;
  const alt = (i: number) => photos[i].alt || `Race photo ${i + 1} of ${total}`;
  const go = (step: 1 | -1) => setIndex((i) => (i + step + total) % total);

  function open(i: number, button: HTMLButtonElement) {
    opener.current = button;
    setIndex(i);
    dialog.current?.showModal();
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      go(e.key === "ArrowRight" ? 1 : -1);
    }
  }

  // A sideways swipe of 50 px or more moves to the next or previous photo.
  function onTouchEnd(e: React.TouchEvent) {
    if (swipeStart.current === null) return;
    const dx = e.changedTouches[0].clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  }

  const photo = photos[index];
  return (
    <>
      <ul className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
        {photos.map((p, i) => (
          <li key={p.src}>
            <button
              type="button"
              onClick={(e) => open(i, e.currentTarget)}
              className="group block aspect-square w-full cursor-zoom-in overflow-hidden bg-pale"
            >
              <Image
                loader={sanityLoader}
                src={p.src}
                width={p.width}
                height={p.height}
                alt={alt(i)}
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                className="size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                style={p.position ? { objectPosition: p.position } : undefined}
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onKeyDown={onKeyDown}
        // Safari doesn't focus a clicked button, so it wouldn't return there on its own
        onClose={() => opener.current?.focus({ preventScroll: true })}
        className="m-0 size-full max-h-none max-w-none bg-ink p-0 text-white opacity-0 transition-[opacity,display,overlay] transition-discrete duration-300 ease-out backdrop:bg-ink open:opacity-100 starting:open:opacity-0 motion-reduce:transition-none"
      >
        {photo && (
          <div className="grid size-full grid-rows-[auto_minmax(0,1fr)_auto]">
            <div className="flex items-center justify-between px-gutter py-3">
              <p aria-live="polite" className="text-[1rem] font-bold tabular-nums">
                {index + 1} / {total}
              </p>
              <button
                type="button"
                aria-label="Close"
                onClick={() => dialog.current?.close()}
                className="flex size-11 cursor-pointer items-center justify-center"
              >
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2.5">
                  <path d="M3 3l14 14M17 3L3 17" />
                </svg>
              </button>
            </div>
            <div
              onTouchStart={(e) => (swipeStart.current = e.touches[0].clientX)}
              onTouchEnd={onTouchEnd}
              className="relative md:mx-gutter"
            >
              <Image
                key={photo.src}
                loader={sanityLoader}
                src={photo.src}
                fill
                alt={alt(index)}
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <div className="flex justify-center gap-2 px-gutter py-4">
              <button type="button" aria-label="Previous photo" onClick={() => go(-1)} className={arrowClass}>
                <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M20 12H5M11 5l-7 7 7 7" />
                </svg>
              </button>
              <button type="button" aria-label="Next photo" onClick={() => go(1)} className={arrowClass}>
                <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M4 12h15M13 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

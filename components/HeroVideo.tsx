"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { VIDEO_MEDIA } from "@/lib/styles";

export function HeroVideo({ src, label }: { src: string; label: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [shown, setShown] = useState(false);

  const wide = useSyncExternalStore(
    (onChange) => {
      const mq = matchMedia(VIDEO_MEDIA);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => matchMedia(VIDEO_MEDIA).matches,
    () => false,
  );

  // Plays on its own unless the visitor has asked for less motion.
  useEffect(() => {
    if (!wide || !video.current) return;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) video.current.play().catch(() => {});
  }, [wide]);

  if (!wide) return null;

  return (
    <>
      <video
        ref={video}
        src={src}
        muted
        loop
        playsInline
        preload="auto"
        aria-label={label}
        onPlaying={() => {
          setPlaying(true);
          setShown(true);
        }}
        onPause={() => setPlaying(false)}
        className={`absolute inset-0 size-full object-cover object-top transition-opacity duration-500 ${shown ? "opacity-100" : "opacity-0"}`}
      />
      <button
        type="button"
        aria-label={playing ? "Pause video" : "Play video"}
        onClick={() => (playing ? video.current?.pause() : video.current?.play())}
        className="absolute right-gutter bottom-4 z-10 flex size-11 cursor-pointer items-center justify-center rounded-[4px] bg-white/90 text-ink hover:bg-white"
      >
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
          {playing ? <path d="M3 2h4v14H3zM11 2h4v14h-4z" /> : <path d="M4 2l12 7-12 7z" />}
        </svg>
      </button>
    </>
  );
}

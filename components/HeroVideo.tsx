"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { VIDEO_MEDIA } from "@/lib/styles";

export function HeroVideo({ src, label }: { src: string; label: string }) {
  const video = useRef<HTMLVideoElement>(null);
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
    <video
      ref={video}
      src={src}
      muted
      loop
      playsInline
      preload="auto"
      aria-label={label}
      onPlaying={() => setShown(true)}
      className={`absolute inset-0 size-full object-cover object-top transition-opacity duration-500 ${shown ? "opacity-100" : "opacity-0"}`}
    />
  );
}

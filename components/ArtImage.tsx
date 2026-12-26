import Image, { getImageProps } from "next/image";
import type { ArtPhoto, Photo } from "@/content/site";

// Shows the phone crop on small screens and the desktop crop from 768 px up.
// Fills its parent, which needs a size and `relative overflow-hidden`.
export function ArtImage({
  photo,
  sizes,
  className = "",
  drift = false,
}: {
  photo: ArtPhoto;
  sizes: string;
  className?: string;
  drift?: boolean;
}) {
  // A hotspot chosen in Sanity overrides the built-in crop position, separately for each crop.
  const focus = [
    photo.phone.position ? "max-md:[object-position:var(--focus-phone)]!" : "",
    photo.desktop.position ? "md:[object-position:var(--focus-desktop)]!" : "",
  ].join(" ");
  const focusVars = { "--focus-phone": photo.phone.position, "--focus-desktop": photo.desktop.position } as React.CSSProperties;
  const imgClass = `absolute inset-0 size-full object-cover ${className} ${focus}`;
  const size = (p: Photo) => ({ src: p.src, width: p.width, height: p.height, alt: p.alt });
  const extra = drift ? { "data-drift": "" } : {};

  // Different subjects need different alt text, so they can't share one <img>.
  // Lazy loading means the hidden one is never downloaded.
  if (photo.phone.alt !== photo.desktop.alt) {
    return (
      <>
        <Image {...size(photo.phone)} alt={photo.phone.alt} sizes="100vw" className={`${imgClass} md:hidden`} style={focusVars} {...extra} />
        <Image {...size(photo.desktop)} alt={photo.desktop.alt} sizes={sizes} className={`${imgClass} hidden md:block`} style={focusVars} {...extra} />
      </>
    );
  }

  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...size(photo.desktop), sizes });
  const {
    props: { srcSet: phone, ...rest },
  } = getImageProps({ ...size(photo.phone), sizes: "100vw" });

  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktop} sizes={sizes} />
      <source srcSet={phone} sizes="100vw" />
      <img {...rest} alt={photo.phone.alt} className={imgClass} style={{ ...rest.style, ...focusVars }} {...extra} />
    </picture>
  );
}

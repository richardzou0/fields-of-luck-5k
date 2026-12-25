import Image, { getImageProps } from "next/image";
import type { ArtPhoto } from "@/content/site";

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
  const imgClass = `absolute inset-0 size-full object-cover ${className}`;
  const extra = drift ? { "data-drift": "" } : {};

  // Different subjects need different alt text, so they can't share one <img>.
  // Lazy loading means the hidden one is never downloaded.
  if (photo.phone.alt !== photo.desktop.alt) {
    return (
      <>
        <Image {...photo.phone} alt={photo.phone.alt} sizes="100vw" className={`${imgClass} md:hidden`} {...extra} />
        <Image {...photo.desktop} alt={photo.desktop.alt} sizes={sizes} className={`${imgClass} hidden md:block`} {...extra} />
      </>
    );
  }

  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...photo.desktop, sizes });
  const {
    props: { srcSet: phone, ...rest },
  } = getImageProps({ ...photo.phone, sizes: "100vw" });

  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktop} sizes={sizes} />
      <source srcSet={phone} sizes="100vw" />
      <img {...rest} alt={photo.phone.alt} className={imgClass} {...extra} />
    </picture>
  );
}

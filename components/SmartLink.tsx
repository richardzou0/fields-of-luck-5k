import Link from "next/link";
import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<"a">, "href"> & { href: string };

// Site pages use Next.js links; everything else opens in a new tab.
export function SmartLink({ href, children, ...rest }: Props) {
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener" {...rest}>
        {children}
      </a>
    );
  }
  const to = href.startsWith("#") ? `/${href}` : href;
  return (
    <Link href={to} {...rest}>
      {children}
    </Link>
  );
}

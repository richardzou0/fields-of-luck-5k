"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { scrollToSection } from "@/lib/scrollToSection";

type Props = Omit<ComponentProps<"a">, "href"> & { href: string };

// Site pages use Next.js links; everything else opens in a new tab.
export function SmartLink({ href, children, onClick, ...rest }: Props) {
  const pathname = usePathname();
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener" onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }
  const to = href.startsWith("#") ? `/${href}` : href;
  return (
    <Link
      href={to}
      onClick={(e) => {
        onClick?.(e);
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        if (scrollToSection(to, pathname)) e.preventDefault();
      }}
      {...rest}
    >
      {children}
    </Link>
  );
}

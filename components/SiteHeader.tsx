"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Photo } from "@/content/site";
import { MenuButton } from "@/components/Menu";
import { SmartLink } from "@/components/SmartLink";

type MenuItem = { label: string; to: string };
type Register = { url: string; label: string };

// True once the marked hero element has scrolled out of view, or on pages without a hero.
function usePastHero(selector: string) {
  const pathname = usePathname();
  const [past, setPast] = useState(false);
  useEffect(() => {
    const el = document.querySelector(selector);
    if (!el) {
      const id = requestAnimationFrame(() => setPast(true));
      return () => cancelAnimationFrame(id);
    }
    const io = new IntersectionObserver(([entry]) => setPast(!entry.isIntersecting), { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [selector, pathname]);
  return past;
}

export function SiteHeader({ logo, menu, register }: { logo: Photo; menu: MenuItem[]; register: Register }) {
  const isHome = usePathname() === "/";
  const solid = usePastHero("[data-hero-top]");

  return (
    <header
      className={`relative z-30 h-16 nav:sticky nav:top-0 nav:h-20 ${isHome ? "-mb-16 nav:-mb-20" : "bg-white"}`}
    >
      <div
        aria-hidden="true"
        className={`absolute inset-0 hidden bg-white transition-opacity duration-500 ease-out motion-reduce:transition-none nav:block ${solid ? "opacity-100" : "opacity-0"}`}
      />
      <div className="relative flex h-full items-center justify-between gap-6 px-gutter">
        <SmartLink href="/#home" className="flex min-h-11 items-center">
          <Image
            src={logo.src}
            width={logo.width}
            height={logo.height}
            alt={logo.alt}
            preload
            className="block h-auto w-[170px] nav:w-[180px]"
          />
        </SmartLink>
        <nav aria-label="Main" className="hidden items-center gap-[clamp(1.125rem,2.083vw,2.25rem)] nav:flex">
          {menu.map((item) => (
            <SmartLink
              key={item.to}
              href={item.to}
              className="inline-flex min-h-11 items-center text-nav font-bold whitespace-nowrap line-hover [--line-y:6px]"
            >
              {item.label}
            </SmartLink>
          ))}
          <a
            href={register.url}
            target="_blank"
            rel="noopener"
            className="ml-1.5 inline-flex h-12 items-center justify-center rounded-[4px] border-2 border-green bg-green px-7 text-[1.125rem] font-extrabold whitespace-nowrap text-white button-motion hover:bg-white hover:text-green"
          >
            {register.label}
          </a>
        </nav>
        <MenuButton className="-mr-2.5 flex size-11 cursor-pointer items-center justify-center nav:hidden" />
      </div>
    </header>
  );
}

// Phones: once the hero's Register button is gone, Register and the menu stay pinned to the bottom.
export function RegisterBar({ register }: { register: Register }) {
  const show = usePastHero("[data-hero]");
  // Always in the page; it slides up into view when shown and back down out of view when not.
  // Hidden, it is also invisible, so it can't be tabbed to.
  return (
    <div
      data-menu-bar
      aria-hidden={!show}
      className={`sticky bottom-0 z-30 grid grid-cols-[minmax(0,1fr)_3.5rem] gap-2 bg-white px-gutter py-2.5 transition-[translate,opacity,visibility] duration-400 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none nav:hidden ${
        show ? "visible translate-y-0 opacity-100" : "invisible translate-y-full opacity-0"
      }`}
    >
      <a
        href={register.url}
        target="_blank"
        rel="noopener"
        className="flex h-14 items-center justify-center rounded-[4px] border-2 border-green bg-green text-button font-extrabold text-white button-motion hover:bg-white hover:text-green"
      >
        {register.label}
      </a>
      <MenuButton className="flex h-14 cursor-pointer items-center justify-center rounded-[4px] border-2 border-ink bg-white button-motion hover:bg-ink hover:text-white" />
    </div>
  );
}

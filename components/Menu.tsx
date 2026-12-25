"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { Photo } from "@/content/site";

type MenuItem = { label: string; to: string };
type Register = { url: string; label: string };

const MenuContext = createContext<(trigger: HTMLElement) => void>(() => {});
export const useOpenMenu = () => useContext(MenuContext);

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// Moves to a section on the home page, or to another page.
function goTo(href: string, pathname: string, push: (href: string) => void) {
  const [path, hash] = href.split("#");
  if (hash && (path || "/") === pathname) {
    const target = document.getElementById(hash);
    if (!target) return;
    history.pushState(null, "", `#${hash}`);
    target.tabIndex = -1;
    target.style.outline = "0";
    target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: reducedMotion() ? "instant" : "smooth" });
    return;
  }
  push(href);
}

export function MenuProvider({
  logo,
  menu,
  register,
  children,
}: {
  logo: Photo;
  menu: MenuItem[];
  register: Register;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const trigger = useRef<HTMLElement | null>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  const show = useCallback((el: HTMLElement) => {
    trigger.current = el;
    setOpen(true);
  }, []);

  const close = useCallback((refocus: boolean) => {
    document.documentElement.style.overflow = "";
    setOpen(false);
    // Stay on screen briefly so the menu can fade out.
    if (!reducedMotion()) {
      setClosing(true);
      window.setTimeout(() => setClosing(false), 220);
    }
    // Wait a frame: until the menu has closed, the rest of the page can't take focus.
    if (refocus) requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
  }, []);

  useEffect(() => {
    if (!open) return;
    document.documentElement.style.overflow = "hidden";
    dialog.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return close(true);
      if (e.key !== "Tab" || !dialog.current) return;
      const items = [...dialog.current.querySelectorAll<HTMLElement>("a[href],button")];
      const i = items.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) {
        e.preventDefault();
        items.at(-1)?.focus();
      } else if (!e.shiftKey && i === items.length - 1) {
        e.preventDefault();
        items[0]?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  // Close if the window grows into the desktop layout.
  useEffect(() => {
    const wide = matchMedia("(width >= 68.75rem)");
    const onChange = () => wide.matches && close(false);
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, [close]);

  return (
    <MenuContext.Provider value={show}>
      <div ref={page} inert={open}>
        {children}
      </div>
      {(open || closing) && (
        <div
          ref={dialog}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          aria-hidden={!open}
          tabIndex={-1}
          className={`fixed inset-0 z-50 flex flex-col overflow-y-auto bg-white outline-none transition-[opacity,translate] motion-reduce:transition-none ${
            open
              ? "duration-300 ease-out starting:-translate-y-3 starting:opacity-0"
              : "pointer-events-none -translate-y-3 opacity-0 duration-200 ease-in"
          }`}
        >
          <div className="flex h-16 shrink-0 items-center justify-between px-gutter">
            <Image src={logo.src} width={logo.width} height={logo.height} alt={logo.alt} className="block h-auto w-[170px]" />
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => close(true)}
              className="-mr-2.5 flex size-11 cursor-pointer items-center justify-center"
            >
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            </button>
          </div>
          <nav aria-label="Main" className="flex flex-1 flex-col justify-center gap-3 px-gutter py-6">
            {menu.map((item, i) => (
              <a
                key={item.to}
                href={item.to}
                style={{ transitionDelay: open ? `${80 + i * 35}ms` : "0ms" }}
                onClick={(e) => {
                  e.preventDefault();
                  close(false);
                  goTo(item.to, pathname, router.push);
                }}
                className="flex min-h-11 items-center font-display text-menu leading-[0.9] font-black tracking-[-0.005em] uppercase transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] starting:translate-y-4 starting:opacity-0 motion-reduce:transition-none"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="px-gutter py-2.5">
            <a
              href={register.url}
              target="_blank"
              rel="noopener"
              className="flex h-14 items-center justify-center rounded-[4px] border-2 border-green bg-green text-button font-extrabold text-white button-motion hover:bg-white hover:text-green"
            >
              {register.label}
            </a>
          </div>
        </div>
      )}
    </MenuContext.Provider>
  );
}

export function MenuButton({ className, children }: { className: string; children?: React.ReactNode }) {
  const open = useOpenMenu();
  return (
    <button type="button" aria-label="Menu" onClick={(e) => open(e.currentTarget)} className={className}>
      <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M3 8h18M3 16h18" />
      </svg>
      {children}
    </button>
  );
}

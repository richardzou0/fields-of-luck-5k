"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { Photo } from "@/content/site";
import { scrollToSection } from "@/lib/scrollToSection";

type MenuItem = { label: string; to: string };
type Register = { url: string; label: string };

const MenuContext = createContext<(trigger: HTMLElement) => void>(() => {});
export const useOpenMenu = () => useContext(MenuContext);

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const lineMotion =
  "origin-center transition-[translate,rotate] duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] [transform-box:fill-box] starting:translate-y-0 starting:rotate-0 motion-reduce:transition-none";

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
  // Opened from the bottom Register bar: the close button goes where that bar's menu button
  // was, under the visitor's thumb. Opened from the header: top right, like the header button.
  const [fromBar, setFromBar] = useState(false);
  const trigger = useRef<HTMLElement | null>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  const show = useCallback((el: HTMLElement) => {
    trigger.current = el;
    setFromBar(!!el.closest("[data-menu-bar]"));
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
          className={`fixed inset-0 z-50 flex flex-col overflow-y-auto bg-white outline-none transition-opacity motion-reduce:transition-none ${
            open ? "duration-300 ease-out starting:opacity-0" : "pointer-events-none opacity-0 duration-200 ease-in"
          }`}
        >
          <div className="flex h-16 shrink-0 items-center justify-between px-gutter">
            <Image src={logo.src} width={logo.width} height={logo.height} alt={logo.alt} className="block h-auto w-[170px]" />
            {!fromBar && (
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => close(true)}
                className="-mr-2.5 flex size-11 cursor-pointer items-center justify-center"
              >
                <MenuToX open={open} />
              </button>
            )}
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
                  if (!scrollToSection(item.to, pathname)) router.push(item.to);
                }}
                className="flex min-h-11 items-center font-display text-menu leading-[0.9] font-black tracking-[-0.005em] uppercase transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] starting:translate-y-4 starting:opacity-0 motion-reduce:transition-none"
              >
                {item.label}
              </a>
            ))}
          </nav>
          {/* Same layout as the bottom Register bar, so its menu button turns into the X in place */}
          <div className={`px-gutter py-2.5 ${fromBar ? "grid grid-cols-[minmax(0,1fr)_3.5rem] gap-2" : ""}`}>
            <a
              href={register.url}
              target="_blank"
              rel="noopener"
              className="flex h-14 items-center justify-center rounded-[4px] border-2 border-green bg-green text-button font-extrabold text-white button-motion hover:bg-white hover:text-green"
            >
              {register.label}
            </a>
            {fromBar && (
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => close(true)}
                className="flex h-14 cursor-pointer items-center justify-center rounded-[4px] border-2 border-ink bg-white"
              >
                <MenuToX open={open} />
              </button>
            )}
          </div>
        </div>
      )}
    </MenuContext.Provider>
  );
}

// The menu icon's two lines turn into an X as the menu opens, and back as it closes.
function MenuToX({ open }: { open: boolean }) {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M3 8h18" className={`${lineMotion} ${open ? "translate-y-1 rotate-45" : ""}`} />
      <path d="M3 16h18" className={`${lineMotion} ${open ? "-translate-y-1 -rotate-45" : ""}`} />
    </svg>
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

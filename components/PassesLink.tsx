"use client";

import { useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { formMessages } from "@/content/site";
import { PassesForm } from "@/components/Forms";
import { headline } from "@/lib/styles";

const noop = () => () => {};

// A "#discount" link in the copy opens the group discount form in a box over the page.
export function PassesLink({ children, className }: { children: React.ReactNode; className: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  // The box goes at the end of the page's main area, since the link sits inside a paragraph
  // and the site's fonts are set on the area around <main>, not on <body>.
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  function open() {
    dialog.current?.showModal();
    // Start in the first field rather than on the close button
    dialog.current?.querySelector<HTMLInputElement>("input[data-check]")?.focus();
  }
  return (
    <>
      <button ref={button} type="button" onClick={open} className={`cursor-pointer ${className}`}>
        {children}
      </button>
      {mounted &&
        createPortal(
          <dialog
            ref={dialog}
            aria-labelledby="passes-title"
            // Safari doesn't focus a clicked button, so it wouldn't return there on its own
            onClose={() => button.current?.focus({ preventScroll: true })}
            // Clicking the dimmed page around the box closes it
            onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
            className="m-auto w-[calc(100%-2rem)] max-w-[30rem] rounded-[4px] bg-white p-0 text-ink opacity-0 transition-[opacity,translate,display,overlay] transition-discrete duration-300 ease-out backdrop:bg-ink/60 backdrop:opacity-0 backdrop:transition-[opacity,display,overlay] backdrop:transition-discrete backdrop:duration-300 open:opacity-100 open:backdrop:opacity-100 starting:open:translate-y-3 starting:open:opacity-0 starting:open:backdrop:opacity-0 motion-reduce:transition-none"
          >
            <div className="relative p-6 sm:p-8">
              <button
                type="button"
                aria-label="Close"
                onClick={() => dialog.current?.close()}
                className="absolute top-3 right-3 flex size-11 cursor-pointer items-center justify-center"
              >
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2.5">
                  <path d="M3 3l14 14M17 3L3 17" />
                </svg>
              </button>
              <h2 id="passes-title" className={`${headline} mb-6 pr-10 text-[2.5rem]`}>
                {formMessages.passesHeadline}
              </h2>
              <PassesForm />
            </div>
          </dialog>,
          document.querySelector("main") ?? document.body,
        )}
    </>
  );
}

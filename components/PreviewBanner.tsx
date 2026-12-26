"use client";

import { useIsPresentationTool } from "next-sanity/hooks";

// Shown when someone views the site in preview mode outside the editor, so they can get back
// to the published site. Inside the editor's preview it stays hidden.
export function PreviewBanner() {
  // null while it's still finding out, true inside the editor
  if (useIsPresentationTool() !== false) return null;
  return (
    <a
      href="/api/draft-mode/disable"
      className="fixed bottom-4 left-4 z-50 rounded-[4px] bg-ink px-4 py-3 text-[1rem] font-bold text-white"
    >
      Exit preview
    </a>
  );
}

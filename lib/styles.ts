// Class lists used across sections, so headlines and links stay consistent.

// Sofia Sans Extra Condensed 900, uppercase: headlines and times
export const display = "font-display font-black uppercase tracking-[-0.005em]";

// Section headline line height: 0.9 on phones, 0.88 from 768 px up
export const headline = `${display} leading-[0.9] text-balance md:leading-[0.88]`;

// Underlined text links ("Get directions", "Get in touch.")
export const textLink =
  "inline-flex min-h-11 items-center text-link font-bold line-link [--line-y:6px]";

// Outlined button ("View the route on MapMyRun")
export const outlineButton =
  "flex min-h-14 items-center justify-center rounded-[4px] border-2 border-ink bg-white px-4 py-2 text-center text-button font-bold button-motion hover:bg-ink hover:text-white sm:px-7 sm:whitespace-nowrap";

// Green Register button
export const registerButton =
  "flex h-14 items-center justify-center rounded-[4px] border-2 border-green bg-green font-extrabold whitespace-nowrap text-white button-motion hover:bg-white hover:text-green";

// Body copy
export const body = "text-body leading-[1.5] text-pretty";

// Wide screens get the hero drone clip; phones and portrait tablets keep the still and never download it.
export const VIDEO_MEDIA = "(min-width: 1024px) and (orientation: landscape)";

// Dark fade behind text that sits low on a photo. It never reaches the sky.
export const photoFade =
  "bg-[linear-gradient(0deg,rgba(16,33,26,0.9)_0%,rgba(16,33,26,0.78)_45%,rgba(16,33,26,0)_100%)] md:bg-[linear-gradient(0deg,rgba(16,33,26,0.9)_0%,rgba(16,33,26,0.74)_45%,rgba(16,33,26,0)_100%)]";

// A row that pins under the header while the next row slides up over it (768 px and up)
export const stackRow = "md:sticky md:top-0 nav:top-20";

# Fields of Luck 5K

> The race website for the Fields of Luck 5K at The Flower Fields, Carlsbad, on Sunday, March 14, 2027. Built for Jason (race organizer) from Richard's approved Design A v2.

## Brand Identity
- **Personality:** bright, festive, confident. The venue does the selling.
- **Colors:** Ink `#10211A` (text, footer), Green `#00754A` (Register buttons only), Pink `#F7A9BE`, Yellow `#FFC629`, Pale grey `#ECEFEA`, Orange `#DE4A14` (arch arrows only), Grey green `#C9D3CC`
- **Fonts:** Sofia Sans Extra Condensed (black, uppercase) for headlines and times; Sofia Sans for everything else. Both are stored with the site in `public/fonts/`.
- **Rules:** square photos and panels, 4 px corners on buttons and fields, no shadows or decorative gradients.

## Pages
- **Home** (`/`): the hero with the drone video (desktop) or still photo (phone), then Why, Race Weekend, The Course, What You Get, Giving Back, FAQ, Partners, 2026 Recap (a sideways row of 7 photos) and Contact.
- **Partners** (`/partners`): partner logos with links, and the sponsor line.
- **Gallery** (`/gallery`): the 250 photos from the 2026 race (by Toby Ogden), moved over from the old Squarespace gallery. Click a photo to view it full size; arrows, arrow keys or a swipe move through them. The recap's "Full 2026 photo gallery" link goes here.
- The old address `/home` sends people to `/`.

## Components
- **Header** (`components/SiteHeader.tsx`): logo, menu and Register. It stays pinned to the top and fades to white once you start scrolling, on desktop and phones. On phones, a bar with Register and the menu button sticks to the bottom after the hero's Register button scrolls away.
- **Phone menu** (`components/Menu.tsx`): full screen, fades in while the menu icon turns into an X, closes with Escape, works by keyboard.
- **Footer** (`components/SiteFooter.tsx`): links, email signup, copyright and photo credit.
- **Sections** (`components/sections/`): one file per section on the home page.
- **Forms** (`components/Forms.tsx`, `lib/send.ts`): contact form, footer signup and the group discount popup.
- **Editor** (`sanity.config.ts`, `sanity/`, `app/studio/`): the Sanity editor at /studio. `sanity/schemaTypes/` defines the fields, `sanity/structure.ts` the content list, `sanity/presentation.ts` which page each document appears on.
- **Gallery** (`components/GalleryGrid.tsx`): the photo grid and full-size viewer.
- **Content loading** (`lib/content.ts`): fetches the seven Sanity documents and turns them into what the sections use.

## Where the words and photos live
All copy, links, photos and alt text are edited in **Sanity**, at **`/studio`** on the site (for example fieldsofluckrun.com/studio). Sign in with a Sanity account that's a member of the "Fields of Luck 5K" project.

- **Edit the site** (opens first): the real website with click-to-edit. Hover over any text to outline it, click it, and the field opens beside the page. Changes show in the preview as you type; nothing goes live until you press **Publish**.
- **All content**: the same content as forms, grouped as Race details, Home sections, FAQ, Partners, 2026 Recap, 2026 Gallery and Site settings.
- FAQ questions, partners, recap photos, gallery photos and news links can be added, removed and dragged into order. Every photo needs alt text, except gallery photos, where it's optional.
- Photos: drag the hotspot (the circle) to choose what stays in frame when a photo is cropped. Photos with a separate phone crop have a "Phone crop" field; leave it empty to use the main photo.
- In longer text, `**bold**` makes bold and `[link text](https://…)` makes a link. `{registerUrl}` stands for the Register link from Race details.
- Publishing refreshes the live site within a few seconds (a signed webhook calls `/api/revalidate`).

`content/site.ts` still holds the original content. The site falls back to it if Sanity can't be reached or a document is missing, and `scripts/import-content-to-sanity.mjs` was used to move it into Sanity.

**Settings** (in `.env.local` locally and in Vercel): `NEXT_PUBLIC_SANITY_PROJECT_ID` (u1a2ilg5), `NEXT_PUBLIC_SANITY_DATASET` (production), `SANITY_API_READ_TOKEN` (read-only, for previews), `SANITY_REVALIDATE_SECRET` (shared with the webhook). The dataset is public, so contact messages and signups must never be stored in Sanity.

The race date, start time, venue address and Register link are each entered once and reused. **These places spell out dates or times inside sentences and must be updated by hand each year:**
- Race Weekend: packet pickup days and times, race-day schedule, "Race day: Sunday, March 14"
- The Course: "The course closes at 8:45 AM"
- FAQ: "What should I know for race day?", "Where is packet pickup?", "Can I register on race day?", "Tell me about the course."
- Giving back: "Our 2027 charity partner…"
- Recap: headline and link labels say 2026
- Footer: "© 2027"

## Forms
Three forms, all emailed to Jason (jason@titanium-racing.com) through FormSubmit (formsubmit.co):
- **Contact form** at the bottom of the home page
- **Email signup** in the footer
- **Group discounts**: a popup with name, email and how many people. It opens from any FAQ link written as `[link text](#discount)`, used in "Are there family or group discounts?". The visitor sees "Thanks! A discount code is on the way." and gets an email saying the same.

The address lives in the hosting setting `NEXT_PUBLIC_FORMS_EMAIL`. Forms are sent from the visitor's browser, because FormSubmit blocks messages sent from hosting servers, so the address can be seen in the page's code. The very first message sent makes FormSubmit email Jason an "Activate Form" link, and the site shows the failure message for that one; nothing arrives until he clicks it. The setting now holds FormSubmit's random code for Jason's address instead of the address itself, so his email isn't visible. Activation is tied to the site's address: after the move to fieldsofluckrun.com, the first send will ask Jason to activate again. If sending fails, visitors see "Sorry, that didn't send. Please try again later." Spam protection is invisible: a hidden field and a minimum time on the page. The popup's wording is in `content/site.ts` under `formMessages`.

## Still to do before launch
- Replace the 2026 course map placeholder (`public/images/course-map-2026-placeholder.png`).
- Upload the new 2027 logo (`public/images/logos/fields-of-luck-2027.png`) in Sanity → Settings → Brand → Logo once this change is live. Sanity still holds the old wordmark, and it overrides the file.
- Make a favicon from the new logo.
- Jason clicks FormSubmit's "Activate Form" email after the first form is sent.
- In Sanity, change the "Are there family or group discounts?" answer to `Yes. [Email us](#discount) to ask.` so it opens the discount popup.
- Approve the form messages, including the proposed failure wording.
- Invite Jason to the Sanity project (sanity.io/manage → Fields of Luck 5K → Members, Editor role).
- When the domain moves to fieldsofluckrun.com, update the Sanity webhook address to `https://www.fieldsofluckrun.com/api/revalidate`.
- Test in Safari, Firefox and on a real iPhone.
- The hero video has no pause control (removed at Richard's request). Accessibility rules (WCAG 2.2.2) ask for one on moving video longer than 5 seconds, so add it back if the site must meet WCAG 2.2 AA.

## Recent Changes
- 2026-12-31: Swapped in the new 2027 badge logo (from `Fields Of Luck - 2027-01.ai`) in the header and phone menu. It's square, so it's sized by height to fit the header.
- 2026-12-29: Added the Gallery page (`/gallery`) with the 250 photos from the old Squarespace gallery, managed in Sanity under "2026 Gallery". The recap's gallery link now goes there, so nothing breaks when the domain moves.
- 2026-12-28: Forms now use FormSubmit's random code instead of Jason's email address, so his address is no longer in the site's code.
- 2026-12-27: The contact form's "didn't send" line now sits under the Send button without making the section taller.
- 2026-12-27: The address bar no longer keeps a section name (like `#faq`) after you scroll away from that section. It goes back to the plain page address (`components/SectionAddress.tsx`).
- 2026-12-26: Forms now send from the visitor's browser. FormSubmit was turning away sends from the hosting server (error 403), so nothing was delivered.
- 2026-12-26: Connected Sanity. The editor lives at `/studio` and opens on the live site with click-to-edit. All content and 30 photos were moved into Sanity; the site reads from it and refreshes when content is published.
- 2026-12-25: Hero: removed the video pause/play button. The date drops the comma after Sunday and shows "Sunday" over "March 14, 2027" on phones and tablets (one line on desktop).
- 2026-12-25: Phones: the bottom Register bar slides up and fades in when the hero's Register button scrolls away, and slides back down when you return to the top.
- 2026-12-26: The discount popup moved to the FAQ's "Are there family or group discounts?" answer. "Get passes here." goes back to Race Roster.
- 2026-12-26: Forms now email Jason. Added a discount popup (name, email, how many people).
- 2026-12-26: QA pass. The Partners page now shows the hero photo when its link is shared. Word docs in `public/` are kept out of git and the live site.
- 2026-12-26: Fixed the home page header showing white at the top of the live site after a Sanity publish. It's see-through over the hero again.
- 2026-12-26: The phone header now stays pinned to the top too, and fades to white like the desktop one.
- 2026-12-25: The desktop header's white background now fades in (and out) over half a second when you start scrolling, instead of switching on instantly.
- 2026-12-25: Phone menu: the hamburger icon turns into an X as the menu opens, and back as it closes. The X appears exactly where the tapped menu button was: bottom right when opened from the Register bar (under the thumb), top right when opened from the header.
- 2026-12-25: The 2026 recap row shows photos only. The three video clips (start arch, leaving the start, cheering) and their files were removed; the originals are still in the build materials folder.
- 2026-12-25: Menu and footer links to a section (like 2026 Recap) now scroll straight there from where you are. Clicking the same link twice works, and coming from the Partners page lands directly on the section instead of scrolling down from the top.
- 2026-12-25: Link hovers: underlined links (Get directions, Get in touch., recap and news links, links inside text) slide their line away to the right and redraw it from the left. Header and footer menu links draw a line in from the left. Edit `line-link` and `line-hover` in `app/globals.css` to change them.
- 2026-12-24: Text fields no longer show the blue focus box when clicked. Their border thickens instead (ink on the contact form, white in the footer). Buttons and links keep the blue ring for keyboard users.
- 2026-12-24: Fixed scrolling getting stuck, then jumping, when using a trackpad over the 2026 recap photos (Chrome and Safari). On computers with a mouse or trackpad, the photo row now only moves for sideways scrolling and passes up-and-down scrolling to the page; the arrows and arrow keys still work. Phones keep normal swiping.
- 2026-12-24: Fixed stutter and jumping while scrolling past the 2026 recap on a first visit. The drifting photos now move without being redrawn, recap photos load at the size they're shown and as WebP instead of AVIF, and recap clips only start once they've settled on screen.
- 2026-12-24: Button hovers: buttons fade smoothly into their hover colors and press in slightly when clicked. Register and Send turn into outlined (ghost) buttons, MapMyRun and the recap arrows fill with ink, and Sign up fills with white. To change the timing, edit `button-motion` in `app/globals.css`. FAQ answers slide open and closed. The phone menu fades and slides in, with its links following one after another.
- 2026-12-24: Removed the "pass under the Start/Finish arch three times" text and the arch drawing from The Course, at Richard's request. The section is now the course text and MapMyRun button beside the map.
- 2026-12-24: Built the full site from Design A v2: both pages, all sections, phone menu, pinned bars, hero video with a pause button, motion, forms, search and sharing tags, sitemap and Event data for Google.

## How to Customize
- **Change colors, fonts or type sizes:** edit the tokens at the top of `app/globals.css`. Every section uses them.
- **Change words, links or photos:** go to `/studio`, click the text or photo on the page, edit, then Publish.
- **Add a new editable field:** add it to the schema in `sanity/schemaTypes/`, then use it in the section component.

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
- The old address `/home` sends people to `/`.

## Components
- **Header** (`components/SiteHeader.tsx`): logo, menu and Register. On desktop it turns white once you start scrolling. On phones, a bar with Register and the menu button sticks to the bottom after the hero's Register button scrolls away.
- **Phone menu** (`components/Menu.tsx`): full screen, fades in while the menu icon turns into an X, closes with Escape, works by keyboard.
- **Footer** (`components/SiteFooter.tsx`): links, email signup, copyright and photo credit.
- **Sections** (`components/sections/`): one file per section on the home page.
- **Forms** (`components/Forms.tsx`, `app/actions.ts`): contact form and footer signup.

## Where the words and photos live
All copy, links, photos and alt text are in **`content/site.ts`**, copied word for word from `content.json`. Edit there for now. When Sanity is connected, Jason will edit the same content in the editor instead.

The race date, start time, venue address and Register link are each entered once and reused. **These places spell out dates or times inside sentences and must be updated by hand each year:**
- Race Weekend: packet pickup days and times, race-day schedule, "Race day: Sunday, March 14"
- The Course: "The course closes at 8:45 AM"
- FAQ: "What should I know for race day?", "Where is packet pickup?", "Can I register on race day?", "Tell me about the course."
- Giving back: "Our 2027 charity partner…"
- Recap: headline and link labels say 2026
- Footer: "© 2027"

## Forms
The forms check what's typed, then send it to a webhook address set in the hosting settings:
- `CONTACT_FORM_WEBHOOK_URL` for the contact form
- `SIGNUP_FORM_WEBHOOK_URL` for the email signup

Until those are set, both forms show "Sorry, that didn't send. Please try again later." They never show a thank-you unless the message really went through. Spam protection is invisible: a hidden field and a minimum time on the page.

## Still to do before launch
- Replace the 2026 course map placeholder (`public/images/course-map-2026-placeholder.png`).
- Get the original logo (ideally SVG) for a sharper header logo and a proper favicon.
- Decide where contact messages and signups go.
- Approve the form messages, including the proposed failure wording.
- Find a new home for the 2026 photo gallery (the link still points to the old Squarespace site).
- Connect Sanity so Jason can edit without code.
- Test in Safari, Firefox and on a real iPhone.
- The hero video has no pause control (removed at Richard's request). Accessibility rules (WCAG 2.2.2) ask for one on moving video longer than 5 seconds, so add it back if the site must meet WCAG 2.2 AA.

## Recent Changes
- 2026-12-25: Hero: removed the video pause/play button. The date drops the comma after Sunday and shows "Sunday" over "March 14, 2027" on phones and tablets (one line on desktop).
- 2026-12-25: Phones: the bottom Register bar slides up and fades in when the hero's Register button scrolls away, and slides back down when you return to the top.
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
- **Change words, links or photos:** edit `content/site.ts`.
- **Add a photo:** put it in `public/images/photos/`, then point to it in `content/site.ts` with its width, height and alt text.

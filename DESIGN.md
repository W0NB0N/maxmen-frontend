# maxmen web: design decisions

Sources of truth: brand book + design system (tokens/tokens.json), `claude/homepage-structure.md`
and `claude/homepage-copy.md` in the claude.ai project. This file records build-level decisions.

## Concept card
- **Idea:** the best clinic in the city, lit by golden hour. Precise like a medical record, warm like late sun.
- **Metaphor:** a clinical chart laid on a sunlit table: hairline rules, small exact labels, one human face.
- **Entrance (every page load):** a dark-teal screen plays the supplied animation
  "maxmen-6-mark-outline-fill-dark" (6 s, the slowest in the pack: a hairline draws the mark, then it
  fills with Lume), with the mark at roughly 140 px on phones and 225 px on desktop. When the video
  ends, the screen washes away into the hero photograph.
- **Hero:** full-bleed golden-hour scenes that crossfade slowly with a gentle push-in (landscape frames on
  desktop, portraits on phones), Bone serif headline over a Petrol scrim, and the "clinical record" card
  whose review tick draws in Teal. A pause control with a progress ring satisfies WCAG 2.2.2.
- **Emotion (first 3 s):** calm, exact, safe. "This is a real clinic, and nobody here will judge me."
- **Motion verb:** *settle.* Things fade in and rise 12 px, then rest. Nothing bounces, nothing spins.
- **Screenshot:** the serif "Feel like *yourself* again." beside the sunlit face, with the record card.

## System
- **Palette (tokens only):** ground Bone #F4EFE6 · ink #0E2A2D · muted #56625F · line #D8CFBF ·
  voice Teal #0B6E68 · deep Petrol #143E42 · light Lume #8EE6CF (dark grounds only).
- **Type:** Instrument Serif (display only, 1 italic word per headline, never bold, ≥ 28 px);
  Host Grotesk for everything else; eyebrows SemiBold caps 0.12em. Fluid display: 56 → 104 px.
- **Grid:** 12 cols, 1280 max, 32 gutter desktop; 4 cols, 16 gutter mobile.
- **Shape:** radii 24 (cards) and 36 (hero panels); every button is a pill.
- **Motion:** ease `cubic-bezier(0.2, 0.7, 0.2, 1)` (registered as GSAP CustomEase "brand");
  160 / 240 / 400 / 600 ms. Fades + 12 px rises only. Ambient loops (the breath) are the one
  exception to the duration range, are ≤ 1.5% amplitude, pause off-screen and are off under
  reduced motion.

## Build decisions
- **Next.js 15 App Router + TypeScript, plain CSS modules on generated tokens.** Tokens are generated
  from `tokens/tokens.json` by `scripts/build-tokens.mjs` (runs before every build).
- **No Lenis (native scroll).** Most visitors are on mid-range Android over 4G; smooth-scroll JS
  costs main-thread time and fights native momentum. Calm comes from layout and pacing instead.
- **The entrance needs no JS bundle:** a head script sets html.intro; an inline script gives the video
  its source (only when the intro will play) and releases the hero on the video's `ended` event, with
  safety nets for a play error, blocked autoplay and a 9–10 s cap. Never under reduced motion.
- **Extra hero scenes mount after the entrance**, so only the first image competes with first paint.
- **Scroll states use IntersectionObserver** (nav solid, nav CTA, mobile bar): sturdier than scroll
  maths when a slow phone shifts layout after hydration, and no work while scrolling.
- **GSAP owns everything scroll-driven** (nav state, mobile booking bar, later section signatures),
  on one clock, through `usePage`-style effects that clean up on unmount.
- **Booking overlays, not routes:** CTAs call `openBooking(program?)`. The URL never carries a
  condition. Overlays close with Escape and the Android back gesture.
- **Primary-button treatment:** a Petrol fill rises inside the pill on hover (clip-path), the arrow
  settles 4 px right; press scales to 0.98. One treatment, reused everywhere.
- **One primary per view:** on mobile the nav shows no booking button; the sticky booking bar takes
  over once the hero CTA has left the screen.

## Homepage sections 2–4 (motion thesis)
- **Icon strip (Sand):** one sentence about the method. Custom line icons in the stroke language of the
  sentence open *inside* the line when it enters view, pushing the words apart: the method literally
  makes room. One-shot, 700 ms per icon, staggered 120 ms. Static icons under reduced motion.
- **2 a.m. (Night theme, the page's one dark scroll scene):** focal moment. A private search field types
  his real questions; each one "submits" and rises into a history stack that recedes in depth (fade,
  blur, scale) while the clock beside it moves later into the night. Scrolling is time passing. Then the
  stack dissolves and the answer settles: "You're not the only one asking." plus one cited figure.
  Scroll-scrubbed (sticky stage), reversible; static list + answer without JS or with reduced motion.
- **Programs (Bone):** two tall photo cards, the whole card is the button; image eases in scale on hover
  (child moves, card stays still). The one primary button sits in the "Not sure?" bar.
- **One plan (Sand):** scroll story. Three hairline threads (body, mind, habits) draw one after another
  while the matching expert's sentence takes the stage, then converge into a single trunk that ends in
  the maxmen mark. Scroll-scrubbed (sticky stage), reversible; full diagram + all steps without JS.
- Scroll scenes start live only after hydration (data-live), so no-JS and reduced-motion visitors get
  complete static content; the switch happens below the fold, so it never shifts what is on screen.

## December 2026 update: lighter grounds, sans headlines, glass and light
- Light sections are all Bone (#F4EFE6); Sand is no longer used as a section ground. Depth comes from
  soft halos (`.halo-ground`, radial Lume + Sun at low opacity) instead of a second ground colour.
- Section headlines are Host Grotesk (`.heading`: 560, -0.045em, 40→76px). The one accent word in a
  headline (`<em>`) is Instrument Serif italic in Teal. Instrument Serif on its own is reserved for
  signature moments: the hero line, "You're not the only one asking.", minute numerals, the ₹69
  price and the closing line.
- Glass (frosted, hairline white edge, soft shadow) is used for UI that sits on photography or light:
  call cards, notes, promises, the FAQ booking card. Never on plain Bone body copy.
- Rendered devices (phone, lock screen) are built in CSS, not screenshots, and never show outcomes,
  numbers or condition names.
- Sections: Hero · Icon strip · 2 a.m. · Programs · One plan · First 30 minutes · Pocket · Statement ·
  Experts · Privacy (Petrol) · FAQ · Closing · Footer.

## Paused 8 Dec 2026 · homepage "Voy quality" pass (in progress)
Decided: light (300) headlines sitewide; sticky booking bar on every device; landing pages at
/sexual-health and /weight-loss (built after the homepage).
Done in code, built, NOT yet reviewed or published to the preview:
- `.heading` is now weight 300, -0.04em (italic serif accent word unchanged).
- Nav: Voy layout (menu + "What we treat" left, lockup centred, "How it works" pill right), always on Bone; nav CTA removed.
- Hero photo sits in a rounded frame inset under the nav.
- Booking bar (MobileBookBar) now shows on all devices: glass bar, mark tile, "₹69 root-cause call", Ember button.
Next: review those screens, publish, then the "Care, up close" video-card row (clinical macro loops,
poster stills until the videos arrive), soft light washes between sections, Voy-style closing card.
After the homepage: the two landing pages (structure agreed in chat: hero, pill wheel, self-check, dark
"why it happens", sticky timeline, plan bento, comparison, experts, FAQ, closing).

## 9 Dec 2026 · Redesign: "Fog lifting"
Supersedes the earlier decisions below where they conflict (history kept above).

### Concept
- **Idea:** care that arrives the way morning fog clears. Everything starts private and soft, and comes
  into focus as you move toward a plan.
- **Metaphor:** golden-hour light through mist on a clinic window. Frosted glass is privacy; clearing is
  clarity.
- **Motion verb:** *clear.* Things arrive out of a soft blur and settle into focus (opacity, a 14 to 20 px
  rise and a blur of 6 to 14 px to 0, 0.9 to 1.3 s on `--ease-clear`). Hovers lift fog (a blurred layer
  thins, a photo leans in) or flood light (fills grow from the pointer).
- **Signature moments:** the preloader clearing into the hero; the How it works lifeline (pinned
  horizontal journey, a single line drawing through every station); the footer wordmark.

### System
- **Palette (tokens + atmosphere tints in globals.css):** Bone #F5F7F5 ground · Mist #E6ECE9 · Ink #0E2A2D ·
  Muted #56625F · Petrol #143E42 · Night #0A1F22 · Teal #0B6E68 (voice) · Lume #8EE6CF (dark grounds) ·
  Sun #C98A4B · Ember #EE9443 (booking only). Tints for gradients/bento only: `--lume-mist` #DDF5EC,
  `--sun-haze` #F6E5D1, `--dawn` #F2C9A0, `--sage` #CFE3D6, `--sky` #CFE0E4, `--deep-teal` #0F3437.
  No purple, no blue-violet, no neon.
- **Type:** Host Grotesk for everything; section headlines `.heading` weight 300, -0.045em. One `<em>` per
  headline in Instrument Serif italic (Teal on light, Lume on dark). Hero line is Instrument Serif at
  `--t-hero` (60→160 px). Labels are sentence case; no tracked-uppercase eyebrows above every heading.
- **Shape:** cards 28 px (`--r-card`), panels 36 px (`--r-panel`), every button a pill, glyph tiles ~0.3×size.
- **Grid:** 12 columns, 1280 max, gutter 16 → 24 px (`.container`).

### Atmosphere (src/components/atmosphere, globals.css)
- **Grain:** `.grain` (overlay noise on any positioned box, `--grain-o` to tune) and built into `.field`,
  `FogImage` and glyph planes. Static tile, never animated.
- **Fog on photographs:** `<FogImage fog="edges|bottom|left|right|top|veil|heavy|custom">` stacks the sharp
  photo, its own pre-blurred copy (public/photos/fog, `node scripts/build-fog.mjs`) under a mask, and
  grain. In a `[data-fog-host]` parent, hover/focus lifts the fog. No live CSS blur on photographs.
- **Light fields:** `<Field tone="bone|mist|night|petrol|dawn" />` as the first child of a section with
  `position: relative; isolation: isolate`. Soft gradients drift toward the lagged pointer (MotionRoot
  writes `--fx/--fy`), breathe slowly at rest, breathe only on touch, hold still under reduced motion.
  Any element with `data-pointer` also receives `--fx/--fy`.
- **Seams:** different grounds hand over through soft bands (`.seam`) or fields, never a hard edge.
- **Glass:** `.glass` (light) and `.glass-dark` only on photography, fields and dark grounds; never on
  plain Bone body copy. At most a handful of backdrop-filter layers on screen at once.

### Illustration language
One system for every icon, spot illustration and rendered device: a soft **orb of light** in a brand tone,
a **frosted glass plane** laid over it with a hairline light edge (top-left light source), **fine grain**,
and a **1.5 px rounded line drawing** on a 24 grid (Ink on light, Bone on dark) that draws itself in as
its section clears into view. `<Glyph name tone size />` is the smallest unit; bigger scenes are composed
from the same parts (orbs, planes, hairlines). Never outcomes, numbers, condition names or anatomy beyond
the existing abstract figure. No emoji, no stock 3D blobs, no clip-art.

### Buttons (src/components/ui/Btn.tsx, Button.module.css)
One treatment, five colourways: `primary` Ember (booking, floods Ink), `lume` (dark grounds, floods
Bone), `ink` (secondary on Bone, floods Teal), `glass` (on photos, floods Bone), `ghost` / `ghostLight`
(hairline). Hover: the fill floods from the pointer's entry point, the label eases 2 px, the arrow chip
inverts and its arrow travels out right while a twin travels in from the left; large buttons have a light
magnetic pull. Focus-visible shows the hover state; touch floods on press; reduced motion keeps the
colour change only. One primary per view.

### Motion (src/components/motion/MotionRoot.tsx)
One clock (GSAP ticker). Lenis smooth scroll on desktop with a fine pointer only; touch keeps native
scroll. `[data-reveal]` / `[data-lines] > [data-line]` clear in once. `[data-parallax="0.12"]` moves by
±12% of its height. Reduced motion: no smooth scroll, parallax, pins, scrubs or pointer fields; all
content visible.

### Navigation, preloader, booking bar
- **Nav:** slim (56/60 px) after hims.com; lockup left; "How it works", "Our doctors" (≥1024), a small
  Ember "Book · ₹69" pill (≥900) and a round Menu button. Clear over the hero, frosted Bone after it,
  steps away on scroll down and returns on scroll up. Menu = right-side drawer (`Drawer.tsx`).
- **Preloader:** replaces the 6 s video. Once per tab session, ≤ 2.4 s, driven by real loading (fonts,
  hero image, load). Mark draws and fills with Lume, counter climbs, the screen clears into the hero.
- **Booking bar:** phones and small tablets only (< 900 px); desktop uses the nav pill.

### Sections as built (9 Dec 2026)
- Page order: Hero → IconStrip → NightQuestions → Programs → FitsLife (bento) → ConnectedCare → Lifeline (How it works) → Pocket → Statement → Experts → Faq → Closing → Footer.
- Lifeline (`Lifeline.tsx`, copy in `content/lifeline.ts`): pinned horizontal track ≥1024 px with fine pointer; vertical line on touch; ordered list under reduced motion.
- Bento (`FitsLife.tsx`, `home/bento/`): six tiles on palette tints, tilt + sheen via `gsap.quickTo`, per-tile object animation; plays once in view on touch.
- Footer (`layout/footer/`): edge-to-edge lockup; "light through fog" hover (masked gradient fill + glyph wave) on the GSAP ticker while on screen.
- Buttons use a fixed `--btn-ink` so the night theme's flipped `--ink` never lightens a button's dark parts.
- Keyboard + Lenis: MotionRoot scrolls focus into view when Lenis has overridden the native focus scroll.
- New copy lives in `content/sections-a.ts`, `sections-b.ts`, `bento.ts`, `lifeline.ts`, `footer-extra.ts`; `site.ts` still holds the shared content.

## 9 Dec 2026 · Panels, clear glass, booking bar, solid icons
- **Hero and Statement are inset rounded panels** (`--r-panel`, 28 px on phones) on Bone, under the nav;
  the nav stays on frosted Bone (it only goes clear over a `[data-nav-over]` element). Parallax moves
  only the photo layer inside each panel; type and cards scroll with the panel. The IconStrip mist
  band over the hero's lower edge is retired.
- **Glass (after hims):** shared tokens `--glass-bg/-blur/-edge/-shadow` and `--glass-dark-*` in
  globals.css: mostly transparent, 26–28 px blur with extra saturation, hairline light edge, layered
  drop shadow. `.glass`, `.glass-dark` and every component pane use them.
- **Booking bar on every device:** the mark rises in a glass circle, slides left while the glass
  stretches into the pill, then the offer and the Ember button clear in; it folds back on hide. It
  steps aside over sections with their own booking button (statement, connected, experts, faq, start).
- **Icons are solid pictograms in a plain tinted circle** (`<Glyph>`, `SolidIcon`): one SVG mask per
  icon (solid shapes + bold strokes, details knocked out). Replaces the orb + plane + line drawing.

## 9 Dec 2026 (later) · Slim adaptive nav, clearer glass, 5-step lifeline
- **Nav:** 48/52 px, clear glass (strong blur, faint tint). Colours follow what is under it
  (`lib/surface.ts`: elementsFromPoint against `data-theme="night"` / `data-surface="dark"`); the
  booking bar uses the same switch. Menu trigger is plain text, "What we treat", with two short lines.
- **Glass tokens** are now near-clear (white 14% → 3%); the blur and shadow carry the pane.
- **Drawer:** clear glass over a softened, Bone-lifted page; programs ("What we treat") first.
  Scrollable panels carry `data-lenis-prevent` (Lenis otherwise eats wheel events while stopped).
- **How it works:** five stations (start privately, book, consultation, plan, ongoing). Inside the
  pin, any scroll snaps to the next station in the direction of travel (target locked until done).
- **Statement steps:** wide glass cards, "01/02/03" in Lume, each a little wider than the last.
- **Footer:** compact spacing, fits one desktop screen.

## 10 Dec 2026 · Type, centred hero, arches, stat reveal
- **Type, no decorative serif.** Instrument Serif is retired. Three sans systems live behind
  `html[data-font]` (vars `--f-display/-sans/-accent`, `--display-*`, `--accent-*`), self-hosted with
  `next/font/google`: **Swiss** (default; Geist throughout, the accent word steps up to 500 in
  teal), **Expanded** (Archivo at 116% width for headlines, its true italic as accent, Host Grotesk
  body) and **Humanist** (Hanken Grotesk, its italic as accent). Review any page with
  `?font=swiss|expanded|humanist`: the choice sticks and a small switcher appears; "Done" resets.
  Remove `components/dev/FontSwitch` and the unused families once one is chosen.
- **Hero:** one centred line on the photo, a small brand line bottom left, nothing else; fits the
  first screen. Booking is the glass bar, which now rises shortly after load (no hero button).
- **Arches** (superseded on 10 Dec, see below).
- **2 a.m. answer:** "It's not just you." settles large and centred, then rises and shrinks while
  the figure clears in under it: 27.3% counting with 100 dots (mint: 22.9% in 2019-21, amber: the rise
  to 27.3% in 2023-24). Source small, bottom right.
- **How it works:** four steps (book, consultation call, doctor-recommended plan, sessions and
  growth). No scrub lag; snapping starts 90 ms after the wheel or touch stops (not when Lenis
  finishes drifting) and glides 0.45–0.8 s so the line's head lands exactly on the station.
- **Bento:** rows ~20% shorter; three grounds only (petrol, sand, sage mist); the call-mode tile is
  a small call window that switches between a video call and an audio call.
- **Pocket:** heading and the three promises sit inside the panel beside a cropped phone; the
  section fits one desktop screen.
- **Experts:** the rail pads (and fades) its clipped edges so card shadows never cut off; copy
  rewritten around registration and senior review; a fourth card shows the therapists and
  nutritionists as a team (no invented person).
- **FAQ:** slate and sand light; the booking card is deep petrol glass, "Get your questions answered
  by an expert."
- **Removed:** ConnectedCare's standing hint (the panel appears only with a selection) and the
  Next.js dev badge (`devIndicators: false`).

## 10 Dec 2026 · Curtain arches, second figure, fixed nav
- **Curtain transitions** (`motion/Curtains` + `atmosphere/ArchEdge`): at each Bone/night hand-over
  (strip → 2 a.m., 2 a.m. → programs, bento → connected care, connected care → how it works) the
  incoming section, marked `data-curtain`, slides up over the one before it. The outgoing section
  holds still (translated down by exactly the distance scrolled, for one screen), so the page gets no
  longer. The incoming section carries an `ArchEdge` above its top: a wide, shallow dome of its own
  colour ringed by an ember band that fades out. Curtain sections sit at `z-index: 2` in CSS (a GSAP
  pin rewrites inline styles); a pinned section is resolved through its pin-spacer; at rest the held
  section has no transform at all (it would capture fixed or pinned children). Off under reduced
  motion: the sections follow one another and the arch just overlaps the bottom of the one before.
- **Icon strip:** one screen tall, the line centred in it. Icons: search, a chain link ("what's
  really holding men back") and rising bars with a trend arrow ("a way forward").
- **2 a.m. figures:** two side by side from 900 px; on phones the second replaces the first as you
  scroll. (1) 27.3% of men 15 to 49 overweight or obese, NFHS-6, with 100 dots. (2) 15.8% of men in a
  South Indian community study had erectile dysfunction (about 1 in 6): six figures with one lit,
  and bars for the two age groups the paper reports (8.6% at 26 to 30, 27.6% at 51 to 60). Source:
  Rao, Darshan & Tandon, Indian J Psychiatry 2015;57(2):150-7. It is one community study, and the
  copy says so; don't present it as a national figure.
- **Plain box tile:** the box is larger and cropped by the tile's bottom-right corner.
- **Lifeline snap:** gentler: 0.85 to 1.35 s, eased in and out, after 150 ms of stillness.
- **Nav:** always in view (no hide on scroll down).
- **Scrollbar:** the page uses the drawer's thin scrollbar (ink at 24%, no track).
- **Connected care:** an undrawn connector hid its round cap only once it started drawing, which
  left a stray dot by the plan card; undrawn paths are now hidden.


## 10 Dec 2026 (later) · Arch gap and bowl, 1 in 6, bento back to v1, accent review
- **Arches:** each curtain section sits one arch height (`--arch-h`) below the section before; its
  `ArchEdge` fills that gap. The hold starts when the arch's top meets the screen's bottom, so the
  screen before is whole (the icon line centred, the 2 a.m. figures, the bento's last row) before
  anything covers it. Into the light the edge is a bowl (the dark bulges down), into the night a
  dome; both have a broad, diffused ember band. With curtains off (`html.curtains` absent) the gap
  is painted in the previous section's colour (`from`).
- **Nav:** no booking button (the glass bar carries booking). "How it works" and "Our doctors" get
  the same drawn hairline on hover as "What we treat".
- **2 a.m. figures:** number and line beside each graphic (from 1000 px), sources in a row under
  their own figure (phones: each source shows with its figure). The second figure leads with
  "1 in 6" beside six men (one lit amber); the age bars run under both.
- **Bento:** restored to the first version (main branch), then a new video/audio visual: a small
  tilted glass call window with the doctor's photo; Audio blurs the picture to a round portrait with
  sound rings and a waveform, and strikes through the camera.
- **Statement steps:** one width, each a step left of the one above (both edges step).
- **Doctors:** no booking button, no seal above the title; arrows above the rail, on screen with the cards.
- **Accent font review:** `components/dev/AccentSwitch` (always shown, bottom left; under the nav on
  phones) switches the accent face live: Sans, Instrument Serif, Fraunces, Playfair Display,
  Cormorant Garamond, DM Serif Display, Newsreader, Bricolage Grotesque. Remove it, its script and
  the unused faces in `app/fonts.ts` before production.

## 10 Dec 2026 (evening) · Rising dome, accent shortlist, quieter CTAs
- **Arches, after the ohimark reveal:** each boundary is now a dome that rises from the bottom of
  the incoming section (`ArchEdge`, an overlay one `--arch-h` (14svh) above the section and one
  screen tall). A `radial-gradient(80% 100svh at 50% 100%)` lays wide colour bands (new ground →
  ember → peach → old ground) and GSAP scrubs its `scaleY` 1 → 0 (`power1.in`, section top at the
  screen's bottom → 8 % from the top; `motion/Curtains`). The bands are wide and curved at first,
  then thin and flatten as it rises. Both directions use the dome (round 5's bowl is gone); colours are
  fixed (Bone, Night) because a night section redefines the surface tokens.
- **Accent shortlist** (dev picker, now bottom right on desktop): characterful serifs (Fraunces with
  SOFT/WONK, Young Serif, Gloock, Caprasimo, Calistoga) and bold display sans (Bricolage, Syne,
  Unbounded, Gabarito, Funnel Display). None preloads. Remove the losers once one is chosen.
- **2 a.m. figures:** the sources sit at the scene's bottom left, clear of the booking bar (just above
  it between 900 and 1279 px); on phones each still shows with its own figure. Figure 2 reads
  "1 in 6 Indian men had erectile dysfunction in a community study (15.8%)".
- **Bento:** the plain box is larger and set lower, so the tile's edge cuts its front corner.
- **How it works:** every station is illustrated (no photos): a glass call window, three experts
  whose threads run unbroken into the plan, and a progress line over the check-in week. Lines reveal
  with a clip-path wipe (a dash offset broke on stretched, non-scaling strokes).
- **Doctors:** three cards in a static grid, clear portraits (no fog), no rail or arrows.
- **Icon line:** plain type, no icon tiles; "a way forward" carries the accent.
- **Booking bar:** shows whenever no other booking button is on screen (an observer over every
  `[data-btn]` outside the bar, nav and dialogs).
- **CTA hover, everywhere:** a subtle shift of the button's own colour, and the chip's arrow turns
  to point up and right (−45°). Same on program cards and the booking sheet's choices. Replaces the
  flood and the travelling twin arrow.

## 10 Dec 2026 (night) · Seamless arch end, readable program cards
- **Arch seam:** the grain on `ArchEdge` is masked to the colour bands (over the clear centre it
  lightened the section beneath and left a line where the overlay ends), and the ellipse is 88%
  wide so no band ever meets the overlay's bottom edge.
- **Program cards:** the panel is deep frosted Petrol with Bone type, so it reads over any part of
  the warm photographs; the accent line is Peach (sexual health) or Lume (weight loss). What each
  program helps with is shown as glass pills (`concerns` in `programs.cards`); the body keeps one
  sentence. The arrow chip is Bone, turning Lume on hover.

## 11 Dec 2026 · Bar as the only CTA at the end, glass program panels, docked bar
- **How it works and the closing panel carry no button now:** the booking bar stays up through
  both (it shows whenever no other booking button is on screen) and sits just under the lifeline's
  last step. The closing panel keeps the line, the sub and the reassurance ticks.
- **Program panels** use the booking bar's clear glass as it sits over photos (blur 26px,
  saturate 1.8, a faint Night tint, hairline light edge), Bone type with a soft shadow, glass pills.
- **Docked bar:** the footer's disclaimer is the anchor (`[data-bar-dock]`). When it comes up to the
  bar, the bar stops 22px above its rule, in the free space under the Care and Help columns, and
  scrolls up with the footer (`--dock`, a transform, so it never fights the show / hide
  translate). The footer's own size and layout are unchanged. From 900 px only: on phones
  the columns fill the width, and the bar's own place below "Back to top" is already clear.

## 11 Dec 2026 (later) · Onboarding as a conversation
- **The booking overlay is now the full onboarding flow**, wired to the real API
  (`backend/FRONTEND_API.md`): mobile → WhatsApp code → concern category → name (fat loss only,
  optional, with Skip) → the three consents (labels verbatim from `/intake/config`, never pre-ticked)
  → ₹69 consultation (Razorpay Checkout; price from the API) → call now / pick a time → phone /
  video → booked. A returning visitor resumes where `/me`'s `next_action` says.
- **It reads like a chat.** A greeting in warm brown, a short note, the question in the display face,
  then the control. Each answer stays as a dawn-tinted bubble on the right (with "Change" where the
  answer can still be changed), and the next question clears in underneath while the transcript
  scrolls up. Answered questions fade under the header.
- **Materials are the site's:** the Bone panel with the Lume and dawn orbs and grain, soft white
  panes for fields, pills, consents and chips, Ember only for the one forward action, teal for focus.
  The category cards are the drawer's photo cards (label bottom left, glass arrow chip); their labels
  come from the API.
- **Details:** the code is one real input (`one-time-code`, paste works) under six cells and submits
  itself at six digits; resend and expiry count down. Times are grouped Morning / Afternoon /
  Evening / Night in IST. While Razorpay's window is open the dialog steps out of modal mode (a
  modal dialog would sit above it and make it inert), then returns. After paying, the flow polls
  `/me` if the verify call can't confirm yet.

## 13 Dec 2026 · Type settled, program cards, call art, priced CTAs
- **Type is final:** Geist throughout, **Funnel Display** (600) for the accent word and accent lines.
  The font and accent pickers (`components/dev`), the `data-font` / `data-accent` variants and the
  unused families are gone.
- **Program cards:** the arrow chip sits top right of the frosted panel, level with the name; no
  footer row, so the panel is compact. Three concern pills each. The weight-loss photo is pulled back
  (`image.zoom`, edges fading into a wall of the same colour, `image.bg`). The accent lines are
  lighter with a close dark halo for contrast. Phones drop the body line under the pills.
- **"Not sure" box:** the doctor glyph now reads as a doctor (coat lapels, stethoscope).
- **Video or audio tile:** video is a call on a laptop, audio a call on a phone; the people are
  frosted glass placeholders, never a photo.
- **Priced CTAs (`priced` on Btn/BookButton):** on phones the in-section booking pills show the short
  label with the price inside ("Book consultation ~~₹499~~ ₹69"), and the PriceTag beside them hides.
- **Onboarding:** a small "I agree to the Terms and Conditions" tick under the phone field; the code
  can't be sent until it's ticked. `/terms` is still to be built.
- **How it works, step 04:** the growth chart became a climbing path of sessions (done ones ticked,
  the current one glowing with a "Plan adjusted" tag, the next one hollow) and a "Next session" chip.
  The other three scenes are unchanged.
- **Program cards:** the sexual health body runs to two lines, like weight loss, so both panels match.

## 13 Dec 2026 · Program pages: /sexual-health and /weight-loss

Both pages are built from the homepage's own sections, with page copy in `content/sexual-health.ts`
and `content/weight-loss.ts` (from the earlier static builds in `new_frontend/sexual-page` and
`new_frontend/fatloss-page`). Same header, footer, booking bar and curtain transitions.

- **Shared sections take page data:** Hero (title, photo, positions), FitsLife (title, lead, tiles,
  a seven-tile layout), Lifeline (stations and scene copy through `SceneData`), Statement (steps),
  FAQ, Closing. With no props they render the homepage exactly as before.
- **New bento objects** (`bento/More`): a week's progress card, a plan you switch on yourself
  (medication off, optional), and a photo tile with glass chips.
- **InsightScene** (`pages/InsightScene`): the 2 a.m. section's night language for figures. A
  sticky stage walks through areas as you scroll (or tap one); each panel's chart draws on arrival
  (timeline, 100 dots, bars, people, a falling line, survey columns, a ring). Every figure carries
  its source. Sexual health: "It's rarely just in your head." Weight loss: "It's not just you."
- **SayIt** (sexual health): tap phrases in your own words, then how long and how much it weighs on
  you; it reflects back what it's usually called, what the care team looks at and how common it is.
  Nothing is saved or sent.
- **BodyCheck** (weight loss): weight and height dials, the Indian BMI bands with the global label
  beside it, and the safe-pace estimate drawn month by month (0.5 kg a week, capped at the healthy
  range or 10% of weight).
- **Links and booking:** program cards and the menu's program cards open the pages; on a program
  page every booking button opens with that program chosen, and the onboarding answers the category
  question itself (still changeable).

## 13 Dec 2026 · Legal pages
- Eight routes: `/terms`, `/privacy`, `/refunds`, `/consent`, `/medical-disclaimer`, `/shipping`,
  `/grievance`, `/contact`, all rendered by one server component (`components/legal/LegalPage`) from
  `content/legal/*`. Company details have one source (`content/legal/company.ts`).
- Layout: Bone header in a light field, accent heading, version line, an "In short" card, then the
  full text (~72ch) with a sticky contents list on desktop and a collapsible one on phones. No glass:
  nothing coloured sits behind the text. Readable with JS off; reveals only on the header.
- Footer legal column now links the real pages. The phone-step tick reads "I agree to the Terms and
  Conditions and Privacy Policy". The FAQ "cancel or reschedule" answer is filled. Nav, drawer and footer
  hash links point to `/#...` on legal pages (`sectionHref`).

## 13 Dec 2026 (later) · Doctor cards: cut-out portraits on petrol glass
- **Portraits:** the three doctors are now transparent cut-outs (`public/photos/experts/doctor-1..3.webp`,
  800×1200, made from `../images/doctors/1-3.png`). New names on purpose, so no image cache serves
  the old faces; the old `doc-*.webp` files and their unused fog twins are gone.
- **Card (after the hims product cards):** the portrait stands in a dark petrol glass frame (3:4,
  square on phones) with a dawn light behind the head, a teal light low right, an edge line and
  grain. The cut-out is sized by the frame's height and anchored at the top, so the head always
  shows and the figure runs off the bottom edge. Its shadow follows his outline (drop-shadow) and
  falls down-left, away from the light; a contact shadow sits under him.
- **On the frame, only the name** (frosted petrol panel along the bottom) and the seal. Below it,
  on the light glass card: the specialty in bold as a title ending in -ologist, one short muted
  line on what they do, then three glyph rows: qualifications (form), years of experience
  (calendar) and patients treated (team). The doctors' years add up to
  the "40+ years of combined clinical experience" proof line; keep the two in step.
- **Doctors:** Dr Jitendar Verma (andrologist, medical lead), Dr Saksham Saxena (urologist),
  Dr Hitesh Rathi (endocrinologist). Qualifications, years and patient counts were drafted, not confirmed.
  The count reads "patients treated", not "successful cases": an outcome claim about doctors
  is restricted under the NMC conduct rules and the ASCI health-advertising guidelines.
- **Verified seal (top right):** a 50 px holographic foil disc with no drop shadow, a slow conic turn of brand tints plus a
  faint lilac (the one non-brand tint, there only so the foil reads as holographic), a fixed sheen
  and grain, with "VERIFIED EXPERT" around the ring and a teal check. `role="img"` with the label
  "Verified expert". On card hover the seal tilts -14° (900 ms, ease-clear); the foil keeps its slow turn, and both stop under reduced motion.
- The seal claims verification, so each doctor's qualifications, years and registration must
  really be checked before launch.

## 13 Dec 2026 (later) · Program-page intro
- **What:** on `/sexual-health` and `/weight-loss`, the hero photo opens full screen, the maxmen mark
  draws (hairline, then fills Bone), lifts away at 1.65 s, and the photo contracts into its rounded
  panel (1.05 s, `cubic-bezier(.76,0,.24,1)`); at 2.65 s the headline, brand line, fog and shade come
  in. Taken from the `sexual-page` prototype (its `ShIntro`), same timings.
- **How:** the real hero frame is animated (a FLIP: measured, scaled to cover the screen, released),
  so there is no hand-off jump between a copy and the hero. The sequence lives in the head script
  (`components/intro/Intro.tsx`, `window.__mmPI`) so a hard load starts before first paint;
  `ProgramIntro` (placed after `<Hero>`) starts it on every client navigation to those pages and
  stops it if the visitor leaves mid-way. Timers count from the first painted frame (`pi-go`), so a
  busy main thread after a route change can't cut the mark short.
- **Plays:** every arrival on those pages, hard load or in-app. On a hard load it replaces the
  global preloader there. Not with reduced motion, and not for links with a hash (`#faq`), which
  must land on their section. Any key, tap, click or wheel skips straight to the settled hero.
- Classes on `<html>`: `pi-intro`, `pi-ready`, `pi-go`, `pi-lift`, `pi-contract`, `pi-done`,
  `pi-measure` (one synchronous read). The measured transform is `--pi-from` on `<html>`.
- **Nav and booking bar:** while the photo is full screen they sit under it and can read the surface
  as dark. When the intro clears it fires `mm:surface`, so they re-read it and return to their
  light style (they used to stay dark until the first scroll). While `pi-intro` is on, the surface
  hook (`lib/surface.ts`) reads light without probing, so the nav stays light while the photo shrinks.
- **The mark draws on the compositor (`components/intro/DrawnMark`), here and in the homepage
  preloader.** It used to animate `stroke-dashoffset`, which runs on the main thread: with the CPU at
  mid-range-phone speed the page got about 6 frames in the first 4 s while its JS loaded, so the
  draw jumped. Now a hairline copy is uncovered by a diagonal wipe (two nested layers moving in
  opposite directions, the outer one clips) and a solid copy fades in: transform and opacity only.

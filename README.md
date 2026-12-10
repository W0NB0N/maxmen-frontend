# maxmen web

The maxmen marketing site and ₹69 booking flow. Next.js 15 (App Router, TypeScript), plain CSS
modules on design tokens, GSAP for motion.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (regenerates tokens first)
npm start          # serve the production build
```

Node 20+. TypeScript is pinned to 5.x (TypeScript 7 does not yet expose the API Next.js 15 uses).

### Backend API

The booking flow talks to the MaxMen API (`backend/FRONTEND_API.md`). Copy `.env.example` to
`.env.local` and set `NEXT_PUBLIC_API_URL` (default `http://localhost:8000`). The API only answers
origins in its `CORS_ORIGINS`: in dev that is `http://localhost:3000`, so run the site on port 3000
or ask for your port to be added. WhatsApp codes reach only numbers on Meta's test list until go-live;
payments are Razorpay test mode.

## Deploy

Vercel: import the repo, no settings needed. Any Node host: `npm run build && npm start`.
Set the production domain in `src/content/site.ts` (`site.url`).

## Where things live

| Path | What |
|---|---|
| `tokens/tokens.json` | Design-system export. **The only source of colours, type sizes, spacing, radii.** |
| `scripts/build-tokens.mjs` | Generates `src/styles/tokens.css` from it (runs before dev/build). |
| `src/content/site.ts` | All copy. `[brackets]` are placeholders to fill before launch. |
| `src/components/intro/` | The entrance: the mark draws, fills, and washes into the hero (pure CSS). |
| `src/components/home/` | Homepage sections (hero so far). |
| `src/components/booking/` | Booking overlay: provider, sheet, `BookButton`, and the onboarding conversation (`Onboarding.tsx`, controls in `steps.tsx`). Every CTA opens it; no route ever carries a condition. |
| `src/lib/api.ts` | API client: base URL, tokens, shared refresh, error codes, IST formatting. |
| `src/components/layout/` | Nav and the mobile booking bar. |
| `src/components/brand/` | Logo, inlined from the supplied SVGs (path data must never be edited). |
| `public/photos/` | Editorial photography (AI-generated placeholders: replace before launch). |
| `public/brand/motion/` | Supplied logo animation used as the motion spec for the intro. |
| `DESIGN.md` | Concept, motion rules and build decisions. |

## Rules baked in

- One primary action everywhere: **Book my ₹69 call**, opening the overlay.
- Motion: `cubic-bezier(0.2, 0.7, 0.2, 1)`, 160–600 ms, fades and 12 px rises. Everything is off under
  `prefers-reduced-motion`, and content never depends on JavaScript to become visible.
- The intro plays once per browser session.
- Privacy: neutral `<title>` and metadata; no condition names in URLs.

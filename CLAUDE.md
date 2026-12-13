# maxmen web (final customer frontend)

**This folder is the frontend we ship and keep improving.** It is the customer site for maxmen.in
(marketing pages + the ₹69 booking flow). The other folders in `new_frontend/` (`maxmen-web`,
`maxmen-web-main`, `shivansh-backup`, previews...) are older copies or references; don't edit them.

Read before working here, in this order:
1. `../../CLAUDE.md`: the company, brand rules, discretion rules and the customer journey.
2. `../COPY_VOICE.md`: copy voice and trust rules (the ₹69 call is with a **health consultant, not a doctor**).
3. `README.md`: run, build, deploy, where things live.
4. `DESIGN.md`: dated decision log. **Later entries override earlier ones**: read the newest first.
5. The `maxmen-brand-system` skill (`references/codebase.md`) for any new page or section.

## Stack and commands
Next.js 15 App Router, TypeScript, CSS modules on generated tokens, GSAP, Lenis (desktop only).
- `npm run dev` (http://localhost:3000; proxies the API through `/mm-api`)
- `npm run typecheck`, `npm run build`
- Several builds can live side by side: `NEXT_DIST_DIR=.next-x npm run build` / `next start`. That
  build rewrites `tsconfig.json` (adds `.next-x/types`); revert that change afterwards.
- Playwright and axe-core are installed for screenshots and accessibility checks (390 and 1440 widths).

## Where things live
| Path | What |
|---|---|
| `tokens/tokens.json` → `src/styles/tokens.css` | Only source of colours, type, spacing, radii (generated) |
| `src/app/globals.css` | `.heading`, `.lead`, `.container`, `.eyebrow`, fields, grain, reveals |
| `src/content/*.ts` | **All copy.** `site.ts` (homepage, footer), `sexual-health.ts`, `weight-loss.ts`, ... |
| `src/content/legal/` | **Legal pages.** `company.ts` (the one source of company details), `links.ts` (hrefs + labels, safe for client components), one file per document, `types.ts` |
| `src/components/legal/LegalPage.tsx` | The single layout for every legal page (server component, no JS needed) |
| `src/components/booking/` | Booking overlay. `steps.tsx` has the "I agree to the Terms and Conditions and Privacy Policy" tick on the phone step |
| `src/components/layout/` | NavBar, Drawer, Footer, MobileBookBar (shared through `app/layout.tsx`) |
| `src/lib/api.ts` | API client for `https://api.maxmen.in` (see `../../backend/FRONTEND_API.md`) |

Routes: `/`, `/sexual-health`, `/weight-loss`, and the legal pages `/terms`, `/privacy`, `/refunds`,
`/consent`, `/medical-disclaimer`, `/shipping`, `/grievance`, `/contact`.

## Company and legal facts (decided 13 Dec 2026)
- **Operator:** MaxMen Healthcare Private Limited, brand "maxmen". CIN still `[CIN]`.
- **Udyam:** UDYAM-DL-11-0180833 (enterprise name MAXMEN HEALTHCARE, Micro, services, NIC 86909, registered 29 Nov 2026).
- **Registered address (public):** White Flats, Janakpuri Block A2, Near Janak Cinema, Janakpuri, West Delhi, Delhi 110058.
- **Contacts:** care@maxmen.in (support, data requests), grievance@maxmen.in (Grievance Officer, name still `[Grievance Officer name]`).
  Never publish the personal mobile or Gmail from the Udyam certificate.
- **₹69 discovery call:** free reschedule up to 2 hours before; full refund if cancelled before the call starts, or if maxmen cancels or can't connect; no refund once it has happened.
- **Programmes:** leaving early refunds unused sessions pro rata, minus separately priced consultations already delivered. The conditional Zero-Improvement Refund Policy (from `../../legal.txt`) applies to eligible programmes.
- **Shipping:** services only for now. Medicines are not sold or shipped (planned later).
- **Therapy consent:** `../../legal.txt`'s consent form **without clause 9** (therapist boundaries). Those live in the internal Therapist Conduct Agreement, which is not published.
- Source documents: `../../legal.txt`, `../../Udyam Registration Certificate.PDF`.
- The backend's onboarding consents (health data, WhatsApp, 18+) and their version live in
  `../../backend/app/config/intake.py` (`CONSENT_POLICY_VERSION`). Keep the privacy policy true to what the backend stores and which processors it uses (Razorpay, Meta WhatsApp, Google Calendar/Meet, Vercel, Render, Supabase/Neon, Sentry).
- When any policy text changes, bump `legalVersion` in `src/content/legal/company.ts`.

## Rules that bite
- Never name a condition in a URL slug, a `<title>` of a personal link, a share preview, or anything sent to one customer. Legal and program pages may discuss conditions in their body text.
- Never hard-code ₹69/₹499 in components: `site.offer` and `PriceTag`.
- Hash links (`#faq`, `#experts`, `#how-it-works`) only exist on `/` and the program pages. Use `sectionHref()` from `content/legal/links.ts` in shared navigation.
- Client components must not import `content/legal/index.ts` (it would ship every policy's text). Import `content/legal/links.ts` instead.
- `[bracketed]` text is a placeholder that must be filled before launch.

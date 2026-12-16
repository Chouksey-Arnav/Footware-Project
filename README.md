# Waysole

**The sneaker that senses the way ahead.**

Waysole is an open source sneaker prototype with obstacle sensors and gentle haptic guidance built into the sole, designed with and for people who are blind, have low vision, or have limited mobility. This repo holds the project's waitlist site.

> Status: early mock for the core team. Search engines are blocked until we choose to go public (see [Going public](#going-public)).

## What's on the site

| Section | Purpose |
| --- | --- |
| Hero | What Waysole is, in one breath, with a described illustration of how a step is guided |
| Why a shoe | The four design goals: hands free, looks like a sneaker, felt not heard, adds to a cane instead of replacing it |
| How it works | Sense, decide, guide (clearly marked as the planned approach, not a locked spec) |
| Roadmap | Phase 1 digital prototype, funding, v1 build and testing, pre-assembled pairs later |
| Open source | The Arduino and Prusa model: public blueprints, finished pairs later |
| Build with us | Recruiting CAD, electronics, firmware, and outreach people |
| Waitlist | Email, who you are, builder skills and portfolio link, an optional note |
| FAQ | Honest answers, including "does this replace a cane?" (no) |

There are no fake stats, testimonials, partner logos, or sign up counts anywhere on the page.

## Quick start

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. With no environment variables set, sign ups are saved to `.data/waitlist.jsonl` on your machine (that folder is git ignored), and the success screen says so.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Local dev server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generate route types, then TypeScript |
| `npm test` | Unit tests (Vitest) for validation, rate limiting, and storage selection |
| `npm run check` | All of the above, in order |

GitHub Actions runs `npm run check` on every pull request, and CodeQL code scanning runs on pull requests and weekly.

## Where sign ups go

The form posts to `POST /api/waitlist`, which validates the input, checks a hidden honeypot field, blocks cross site posts, rate limits each address (5 tries per 10 minutes), and then saves the sign up. Storage is chosen by environment variables. Copy `.env.example` to `.env.local` to start.

| Setup | Variables | Behavior |
| --- | --- | --- |
| Supabase (recommended) | `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | Inserts into `waitlist_signups`. Repeat emails are quietly ignored. |
| Any webhook | `WAITLIST_WEBHOOK_URL`, optional `WAITLIST_WEBHOOK_SECRET` | Sends `{ "type": "waitlist.signup", "data": { ... } }` as JSON |
| Nothing, in development | none | Appends to `.data/waitlist.jsonl` |
| Nothing, in production | none | The form says the waitlist isn't open yet. No email is silently lost. |

If both Supabase and a webhook are set, Supabase wins. To add another backend (Airtable, Resend, Google Sheets), add one more store in `src/lib/waitlist/store.ts`. The API route doesn't change.

### Setting up Supabase

1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor**, paste [`supabase/schema.sql`](supabase/schema.sql), and run it. It creates the table with row level security on and no public policies, so the public anon key can't read anyone's email.
3. In **Project Settings, API**, copy the project URL and the `service_role` key into `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`.
4. Keep the service role key on the server only. Never give it a `NEXT_PUBLIC_` prefix and never commit it.

To see traction, run `select * from waitlist_counts;` for sign ups by role.

### A note on the rate limiter

It lives in memory, so it resets on restart and each serverless instance counts separately. It keys on the address your host reports (Vercel's own header, `x-real-ip`, or the proxy added end of `x-forwarded-for`), so callers can't dodge it by faking headers, as long as the app sits behind a normal host or proxy. That's fine for stopping a single script. If the site ever sees real abuse, swap it for a shared store such as Upstash Redis behind the same `check()` interface.

## Accessibility

The product is for people who are blind, have low vision, or have limited mobility, so the site has to meet that bar first.

- **Contrast:** every text color passes WCAG 2.1 AA in both light and dark themes, most pass AAA. Body text is 14:1 or better, secondary text 6.9:1 or better. Form borders are 3:1 or higher (WCAG 1.4.11). Ratios are noted in `src/app/globals.css`.
- **Themes:** warm paper by default, a matching dark theme when the visitor's system asks for it.
- **Type:** Newsreader serif for headlines, Atkinson Hyperlegible Next (designed by the Braille Institute for low vision readers) for everything people read. Both self hosted.
- **Keyboard:** skip link, logical tab order, a thick, high contrast focus ring on every interactive element (black in light mode, yellow in dark), no hover only content, no hidden menus.
- **Screen readers:** labelled landmarks for every section, one `h1` and an ordered heading outline, a real `<title>` and `<desc>` on the illustration, decorative icons hidden.
- **Form:** real labels, hints tied with `aria-describedby`, `aria-invalid` on errors, an error summary that takes focus and links to each field, a polite live region for progress, focus moved to the confirmation heading on success, and a submit button that stays focusable while sending.
- **Motion:** looping animations are removed entirely when `prefers-reduced-motion` is on.
- **Other modes:** `prefers-contrast: more` brightens secondary text, and forced colors mode (Windows High Contrast) keeps focus visible.
- **No JavaScript:** content and FAQ answers render without it.

Before going public, test with VoiceOver (macOS and iOS) and NVDA (Windows), and ask a few people who would actually wear Waysole to try the form.

## Project structure

```
src/
  app/
    api/waitlist/route.ts   Validation, honeypot, rate limit, storage
    layout.tsx              Metadata, skip link
    page.tsx                Section order
    globals.css             Theme tokens, focus, motion and contrast rules
    icon.svg, robots.ts
  components/               One file per section, plus the form
  lib/
    site.ts                 Name, tagline, links, indexing switch
    waitlist/               Shared schema, rate limiter, storage adapters
supabase/schema.sql         Table, constraints, row level security
docs/brand.md               Name rationale, colors, logo prompts
```

## Going public

The team agreed to hold the public launch until the first builders join. When you're ready:

1. Connect a store (Supabase or a webhook) and test a real sign up.
2. Set `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_GITHUB_URL`, and optionally `NEXT_PUBLIC_CONTACT_EMAIL`.
3. Replace the placeholder logo in `src/components/Logo.tsx` and `src/app/icon.svg` (see [docs/brand.md](docs/brand.md)).
4. Set `NEXT_PUBLIC_ALLOW_INDEXING=true` and deploy (Vercel works out of the box for Next.js).
5. Add a short privacy page if you start collecting more than email and role.

## License

The code in this repo is released under the [MIT License](LICENSE).

MIT is a software license and isn't a great fit for physical designs. For the CAD files, schematics, and PCB layouts, consider the [CERN Open Hardware Licence v2](https://ohwr.org/cern_ohl_s_v2.txt) (the strongly reciprocal "S" variant keeps improvements open) and decide as a team before the first design files are published.

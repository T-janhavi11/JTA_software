# JTA Software

A one-page marketing site for JTA Software — an AI, automation and software
development company. Built with Next.js (App Router), TypeScript, Tailwind
CSS v4 and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Before you launch

A few placeholders need real values before this goes live — all defined in
[`src/lib/constants.ts`](src/lib/constants.ts):

- **`BOOKING_URL`** — currently `"#consultation"`, which scrolls to the
  on-page consultation form. Point it at a real booking link (Calendly,
  Cal.com, etc.) when one exists. Every "Book a Consultation" CTA on the
  site reads from this constant.
- **`LEXAVANT_URL`** — the Lexavant case-study link in the "Selected Proof"
  section. Falls back to `BOOKING_URL` until set.
- **`CONTACT_EMAIL`** — used for the footer, the consultation section, and
  the enquiry form's `mailto:` submission.
- **`LINKEDIN_URL`** — footer social link, currently `"#"`.

## Content structure

Nearly all copy (services, use cases, projects, process steps, etc.) lives
in `src/lib/constants.ts` as typed data — edit there rather than in the
components to keep content and layout separate.

## Assets

The official JTA logo (`public/jta-logo*.png`, `public/jta-icon*.png`) was
supplied as a flat PNG with its background chroma-keyed to transparent —
geometry and colours are untouched. The animated intro sequence on the
homepage is a separate, code-generated network motif (SVG) inspired by the
logo's visual logic, not a redraw of the mark itself; it cross-fades into
the real logo once the sequence completes.

## Deploying to Vercel

This is a zero-config Next.js app — no `vercel.json` needed.

```bash
npx vercel
```

Or connect the repository at [vercel.com/new](https://vercel.com/new) and
deploy directly. Build command `next build`, output is handled automatically
by the Next.js framework preset.

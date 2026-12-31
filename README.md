# Meghauli Films — मेघौली फिल्म्स

Website for **Meghauli Films**, the Nepali production banner of writer-directors
**Sajan Kafle & Aakash Baral**.

## The films

- **Behuli from Meghauli** (बेहुली फ्रम मेघौली, 2024) — comedy-drama starring
  Swastima Khadka & Nischal Basnet, co-produced by Black Horse Pictures and
  Meghauli Films. Released 3 October 2024.
- **Zero Degree** (जिरो डिग्री) — dark comedy starring Bijay Baral, Sanisha
  Bhattarai and Rajan Bhusal (acting debut). In cinemas **29 January 2027**
  (Magh 15, 2083).

## What's on the site

- Home — newspaper-style opening, switchable poster hero, release countdown,
  cinema ticker, film list, directors, and sliding poster/still/set-photo strips
  with a full-screen viewer
- Films — one page per film: synopsis, cast, full credits, facts, trailer/song links
- Directors — Sajan Kafle and Aakash Baral: their stories, credits, portraits
- About — the banner and how the films get made
- Contact — a working enquiry form (see the backend note below)

All editorial content (films, credits, directors, sources) lives in one file:
[`client/src/content.ts`](client/src/content.ts). Edit there to update the site
without touching layout code.

## Tech

- React 19 + TypeScript, Tailwind CSS v4, Vite
- Hash-based routing (`#/films`, `#/directors`, …) — no router dependency
- Standalone build: no Muse Space SDK dependency; deploys as-is on Vercel
  (`vercel.json` included)

## Running and building

```sh
npm install
npm run dev         # local dev server
npm run typecheck   # tsc over the client
npm run build       # production build into dist/
```

## Contact form backend

The contact form posts to `api/enquiry.ts`, a Vercel serverless function
that delivers enquiries by email via Resend. The API key is **never** in
the repo: it is read from environment variables. Copy `.env.example` to
`.env` for local dev (`.env` is gitignored), and set `RESEND_API_KEY` +
`CONTACT_TO_EMAIL` in Vercel project settings for production. Until then
the endpoint returns 503 rather than pretending an enquiry was sent.

## Images and credits

Every poster, still, set photo and portrait the site displays is a local file
in [`client/src/assets/`](client/src/assets/) — the site loads no remote
images. They are the films' real posters, stills and behind-the-scenes
photographs, gathered from public press coverage in December 2026; source
links are listed in the `sources` export in `client/src/content.ts`.

The artwork and photographs remain the property of their respective
productions and photographers. They are included here so the site renders as
built; confirm rights before reusing them elsewhere. Fonts (Archivo, IBM Plex
Mono, Newsreader) load from Google Fonts at runtime, and trailer/song links
point to the official uploads on YouTube.

## Layout of this repo

```
index.html          page shell, meta/OG tags, favicon
vite.config.ts      Vite + React + Tailwind
vercel.json         Vercel build settings
api/
  enquiry.ts        contact form endpoint (key via env vars)
.env.example        env var names (copy to .env, gitignored)
client/
  src/
    App.tsx         pages and routing
    Gallery.tsx     sliding photo strips + lightbox
    content.ts      all editorial content and sources
    theme.css       design tokens and poster-wall styles
    assets/         posters, stills, set photos, portraits
icon.webp           site icon
```

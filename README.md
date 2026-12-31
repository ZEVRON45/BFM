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

- React 19 + TypeScript, Tailwind CSS v4
- Bun as package manager / bundler
- Server actions (`server/src/actions.ts`) + Drizzle ORM over SQLite
  (`server/src/schema.ts`, migrations in `drizzle/`)
- Hash-based routing (`#/films`, `#/directors`, …) — no router dependency

## Running and building

```sh
bun install
bun run typecheck   # tsc over client + server
bun run build       # server bundle + client bundle into */dist
```

> **Note on `@hatch/space-sdk`:** this site was built as a Muse Space, and
> `package.json` resolves `@hatch/space-sdk` from a local `file:` path
> (`/opt/hatch/.../space-sdk.tgz`) that only exists inside that environment —
> it is not published on npm. Inside Muse everything builds as-is. To build
> or host it elsewhere (Vercel, Netlify, your own server), that dependency
> needs replacing: the client uses it for the React Query client, typed
> action calls (`client/src/api.ts`, `client/src/main.tsx`) and the client
> bundle (`client/build.mjs`); the server uses it for `defineAction`
> (`server/src/actions.ts`). Swapping those for a plain Vite build plus a
> small API endpoint is the main porting task.

## Contact form backend

The contact form is real, not decorative: it posts to the `submitEnquiry`
server action, which validates the input and stores it in a
`contact_enquiries` SQLite table (see `drizzle/0002_contact_enquiries.sql`).
That means a purely static host can serve every page but **cannot** store
enquiries — the form needs the server-action runtime (or your own API /
form service wired into `client/src/api.ts`). No enquiry data is included in
this repository.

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
client/
  index.html        page shell, meta/OG tags, favicon
  build.mjs         client bundle entry
  src/
    App.tsx         pages and routing
    Gallery.tsx     sliding photo strips + lightbox
    content.ts      all editorial content and sources
    api.ts          typed client for the server actions
    theme.css       design tokens and poster-wall styles
    assets/         posters, stills, set photos, portraits
server/
  src/
    actions.ts      submitEnquiry server action
    schema.ts       contact_enquiries table
drizzle/            SQL migrations
space.json          Muse Space metadata (name, description, entry)
icon.webp           site icon
```

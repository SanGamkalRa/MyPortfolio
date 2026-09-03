# Portfolio — Sangam Kumar

A single-page portfolio built with Next.js and TypeScript, exported as a static
site. No database, no server, no monthly cost.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
```

## Build it

```bash
npm run build        # writes a static site to ./out
```

`./out` is a plain folder of HTML, CSS and JS. Any host will serve it.

## Editing content

Everything on the page comes from **`lib/content.ts`**. Change the text there
and the page updates. You should not need to touch any other file to keep the
site current.

- `profile` — name, contact details, intro paragraph
- `ledger` — the three numbers under the intro
- `roles` — work history
- `projects` — the project list
- `skills`, `education` — the lower sections

## Add your CV

Put the PDF at `public/sangam-kumar-cv.pdf`. The Download CV button already
points there. If you name the file something else, update `profile.cv` in
`lib/content.ts`.

## Deploying to Cloudflare Pages

1. Push this folder to a new GitHub repo.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Pick the repo. Set:
   - Framework preset: **Next.js (Static HTML Export)**
   - Build command: `npm run build`
   - Build output directory: `out`
4. Save and deploy. You get a `*.pages.dev` URL in about a minute.

Every push to `main` redeploys automatically.

**Custom domain:** buy `sangamkumar.dev` (~NZ$25/year) or a `.co.nz`, then add
it under the project's Custom domains tab. A real domain on your CV reads
better than a `pages.dev` subdomain.

Vercel and Netlify work the same way if you'd rather use those. For GitHub
Pages you'd also need `basePath` set in `next.config.ts`.

## Typeface

The site uses the system sans by default so it builds anywhere. To switch to
IBM Plex Sans, follow the commented instructions at the top of
`app/layout.tsx`. It's a three-line change.

## Structure

```
app/
  layout.tsx      metadata, font, page shell
  page.tsx        assembles the sections
  globals.css     all styling, tokens at the top
components/       one file per section
lib/content.ts    all content — edit this
public/           your CV PDF goes here
```

# Christmas French Gift Voucher

Sales page for the Christmas gift voucher of **Learn French with Damien**, in 12 languages,
with a custom 404 page.

Written in **React + TypeScript**, built with **Vite**, run in the browser by **Preact**
(a 4 KB engine that understands React code, so the page stays extremely light).
The HTML is generated in advance at build time, then published on **GitHub Pages**.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Installs the tools (once, after cloning). |
| `npm run dev` | Opens the page locally with live reload: http://localhost:5173 |
| `npm run build` | Checks the types, builds the site into `dist/`, pre-renders the pages, writes the security policy. |
| `npm run preview` | Serves the built `dist/` folder, to check the final result. |

You normally never run the build yourself: GitHub does it on every push (see below).

## Where things are

```
index.html                 Sales page template (meta tags, structured data for Google)
404.html                   "Page not found" template
public/                    Files copied as they are: fonts, photos, music, favicon, robots.txt
scripts/prerender.mjs      After the build: pre-rendered HTML, inlined CSS, Umami, security policy
src/
  config.ts                Dates, links, email: what you are most likely to change
  boot/boot.js             Tiny script run first: picks the language, adds the search engine links
  main.tsx, not-found.tsx  Entry points of the two pages in the browser
  entry-server.tsx         Used at build time to pre-render the pages
  pages/                   The two pages, made of the components below
  components/              Every block of the page (hero, card, offer, FAQ, footer...)
  hooks/                   Reusable behaviours (countdown, card physics, scroll reveal...)
  lib/                     Helpers without display (music player, fonts, analytics, storage)
  i18n/                    Languages: the texts (locales/) and the code that switches them
  styles/                  CSS, one file per part of the page, plus the 404 page
.github/workflows/         Automatic build and publication on GitHub Pages
```

## Common changes

- **A text**: edit it in `src/i18n/locales/<language>.ts`. English (`en.ts`) is the reference;
  every language must have the same keys (TypeScript refuses the build otherwise).
  The small markup allowed in texts (`<em>`, `<sr>`, `<email/>`...) is listed at the top of `en.ts`.
- **The end date of the offer**: `OFFER_ENDS_AT` in `src/config.ts`.
- **A link or the email address**: `src/config.ts`.
- **Colours, spacing**: the design tokens at the top of `src/styles/tokens.css`.
- **Prices**: they are written in the texts (search for `90` in the language files),
  and in the structured data at the bottom of the `<head>` in `index.html`.

## Analytics (Umami)

Umami is cookie free and GDPR friendly: no consent banner needed.
In GitHub: **Settings > Secrets and variables > Actions > Variables > New repository variable**,
name `UMAMI_WEBSITE_ID`, value: your website id from Umami. The next deployment adds the tracker.
Clicks on the main buttons are recorded as events (`give-voucher`, with the button's placement).

## Security

- Strict Content Security Policy, generated at every build: only the page's own scripts, Acuity
  and Umami may run; no other site can be framed, no form can be sent elsewhere.
- No raw HTML from the language files is ever injected (see `src/i18n/RichText.tsx`).
- Fonts loaded from the CDN are pinned to exact versions and checked with Subresource Integrity.

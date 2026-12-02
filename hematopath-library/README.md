# Hematopath Library

A static content library for haematopathology education, aimed at residents and fellows.
Built with [Astro](https://astro.build) and deployed to Cloudflare Workers static assets.

## Why this shape

- **Static** — no server, no database, no runtime cost. Every page is pre-rendered HTML.
- **Content as Markdown** — adding a case, atlas entry, or review is a file, not a code change.
- **Review status built in** — nothing is presented to trainees as settled until a faculty
  member signs off. Draft entries show a banner and are `noindex`.

## Local development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview  # serve the built output
```

## Project layout

```
src/
  content.config.ts        # schemas + review status enum
  content/
    cases/*.md             # teaching cases
    atlas/*.md             # morphology atlas entries
    reviews/*.md           # topic reviews
  layouts/BaseLayout.astro
  components/
    ContentCard.astro
    ReviewBanner.astro
  pages/
    index.astro
    cases/index.astro  cases/[...slug].astro
    atlas/index.astro  atlas/[...slug].astro
    reviews/index.astro reviews/[...slug].astro
    reference/index.astro
    search/index.astro
    search-index.json.ts   # build-time search index
public/
  _headers                 # security + cache headers
  img/                     # your photomicrographs go here
```

## Adding content

Create a Markdown file in the relevant folder. The filename becomes the URL slug.

```yaml
---
title: 'Approach to the microcytic anaemias'
summary: 'One-line summary shown on cards and in search results.'
category: 'Red cell disorders'
tags: ['anaemia', 'iron']
updated: 2026-12-02
reviewStatus: draft        # draft | in-review | approved
reviewers: []
readingTime: '12 min'      # reviews only
---
```

Atlas entries additionally require `image`, `stain`, `magnification`, and `structure`.
Case entries additionally take `difficulty` and `presentation`.

## Images

Drop photomicrographs in `public/img/` and reference them as `/img/your-file.jpg`.
The placeholder at `public/img/placeholder-morphology.svg` is safe to delete once you have
real images.

For large or numerous images, Cloudflare Images gives you responsive variants and
optimisation without changing the page markup much — worth doing once the atlas grows.

## Deploying to Cloudflare

1. Push this repository to GitHub or GitLab.
2. In the Cloudflare dashboard go to **Workers & Pages → Create application →
   Import a repository** and authorise the Git provider.
3. Build settings:
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
   - **Root directory:** repository root (or the subfolder, if this lives in a monorepo)
4. The first build runs automatically. Every push to the branch rebuilds.
5. Attach a custom domain from the Worker's **Domains** tab.

## Before you publish

- [ ] Replace the placeholder content in `src/content/` with your own material.
- [ ] Have a faculty member review each entry and set `reviewStatus: approved`.
- [ ] Remove `<meta name="robots" content="noindex" />` from `src/layouts/BaseLayout.astro`.
- [ ] Set `site` in `astro.config.mjs` to your production domain.
- [ ] Replace `public/img/placeholder-morphology.svg` with real images.
- [ ] Check that any patient-derived images are de-identified and covered by your
      institutional policy.

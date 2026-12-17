# Avra Paul, The Data Issue

The portfolio of Avra Paul, data scientist and AI engineer, laid out as an issue of a fashion magazine: a cover, a contents page, an editor's letter, five feature spreads, shorter pieces, a masthead and a closing page for correspondence.

Live at [portfolioavra.vercel.app](https://portfolioavra.vercel.app).

## What it does

- The cover masthead shrinks into the header wordmark as you scroll.
- Feature spreads stack on top of each other, and screenshots develop from grayscale into colour as they arrive.
- Opening a feature morphs its plate into the case study's cover (React view transitions).
- The header carries a running head that names the section you're reading.
- The page lifts off a fixed footer at the end.
- Every effect respects reduced motion, and the content reads in full with JavaScript off.

## Stack

Next.js 16 (App Router, fully static), React 19, GSAP with ScrollTrigger and SplitText, Lenis for smooth scrolling, and plain CSS. Type is Bodoni Moda and Jost.

## Editing

All copy lives in [`src/content/site.ts`](src/content/site.ts): projects, experience, education, tools and the letter. Screenshots live in `public/work/<project>/`. The résumé is `public/avra-paul-resume.pdf`.

```bash
npm install
npm run dev
```

`npm run build` checks types and prerenders every page. Pushing to `main` deploys to Vercel.

## History

The previous version of this site, with its full commit history, is kept in the private repository `AvraCodes/portfolio-legacy`.

<!-- last-updated: 2026-12-17T13:38:07Z -->

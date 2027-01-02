# Avra Paul, portfolio

The portfolio of Avra Paul, AI engineer. Live at [portfolioavra.vercel.app](https://portfolioavra.vercel.app).

## Stack

Next.js (static), React, TypeScript, GSAP, Lenis and plain CSS.

## Run it

```bash
npm install
npm run dev
```

`npm run build` downloads the Satoshi font first: its licence allows self-hosting but not committing the files here. `npm run typecheck`, `npm run lint` and `npm test` (after a build) are what CI runs.

## Where things are

| Folder | What |
|---|---|
| `src/app` | routes |
| `src/components` | one folder per section |
| `src/content` | links, lists and longer copy; short headlines sit in their component |
| `src/styles` | design tokens and one stylesheet per section |
| `src/lib` | shared motion, sound and time helpers |
| `scripts` | fetches the font, redraws the project stills and records the film (needs Chrome and ffmpeg) |
| `tests` | browser tests |

<!-- last-updated: 2026-12-31T14:48:54Z -->

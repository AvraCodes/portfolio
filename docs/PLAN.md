# Redesign plan

Status: approved by the owner on 2027-01-01.

Goal: replace "The Data Issue" with a site whose design, layout, motion and polish match the reference (diegogomes.nl) as closely as possible, carrying the owner's own work. All code, copy and media are ours.

Inputs, kept locally: research/motion.md (timings, techniques) and research/visual-spec.md (sizes, colours, slots). Where motion.md suggests a different hero shape, no timecode or no film, this plan overrides it: the brief asks for the closest match.

## 1. Section mapping

| # | Reference | Our version | Fit |
|---|---|---|---|
| 01 | Intro film, 5.6 s, skippable, once per visitor, selection box opens onto the live hero | Same beats and timing, drawn live in the browser instead of a video file: HEY. on light, name over silhouette on dark, role on light, then the selection-box reveal | Same look, different technique |
| 02 | Hero: name inverts across a silhouette, 11 tool cards orbit it, 3 offers, 2 buttons, film HUD | Same layout. AVRA PAUL (9 characters, set about 29% larger so it fills the same width), silhouette traced from the owner's photo, 11 tools with evidence in the owner's code | Direct |
| 02b | Figure shrinks right, two-line headline, floor grid | BUILD IT / BREAK IT. | Direct |
| 03 | Circular wipe to light, one-line role, lede, 5 tags | AI ENGINEER (11 characters, the same length as the reference line), lede, 5 tags | Direct |
| 04 | Selected work: header, index row, 6 pinned stacking cards with live mini-scenes | Same. Eight projects, each with its own abstract study drawn in code, and a label that names the current one | Direct |
| 05 | Manifesto: 5 scroll-driven beats edited by a fake collaborator's cursor | Same five mechanics, new words (section 3) | Direct, new copy |
| 06 | Services: 5 rows, edge-aware fill, image trail, stack marquee | "I BUILD." with 5 rows that finish the sentence, each linked to a project that proves it | Renamed |
| 07 | About: portrait with video on hover, "I make" rotator, experience, tools | Same. On hover the clouds behind the portrait drift while the figure stays still, plus a dither lens under the pointer. Made from the photo, so no video clip is needed | Adapted |
| 08 | Contact: marquees, big title, availability, copy-email stamp, particle name, footer | Same, new copy. Local time is IST | Direct |
| - | Brand film, 18.2 s, 16:9 and 9:16, in a player | Our own 18 s film, rendered by script from the site's own scenes. No generation credits | Adapted |
| - | Sound: synthesised, off by default | Same idea, our own WebAudio sounds | Direct |
| - | Menu, custom cursor, page-transition stairs | Same | Direct |
| - | Case studies: shared template, one toy each, overlay opened by hash | Same template and overlay, but each case is also a real page at `/work/<slug>` | Better for search and sharing |
| - | Award tab on the right edge | Left out | Not ours |

## 2. Case studies: one toy each, built from real behaviour

Order alternates colour and mood, so no two neighbouring cards look alike.

| # | Project | Card scene (loop) | The toy | Real source |
|---|---|---|---|---|
| 1 | coco | Huge Doberman icon; a message is caught and its fake link enlarged | Inbox stress test: step a message through each stage, switch stages off and see what slips through | 8 recorded synthetic messages. Shown beside the weaker public-dataset result, not only the perfect synthetic one |
| 2 | Skynet | Giant yellow split-flap board; a flight is refused because of an open defect | Try to fly it: pick a role, move a flight through its states, the real rules refuse unsafe moves | States, 6 roles and refusal rules in the repo |
| 3 | Sidestep | Vector mouse, five giant bits, two outside the bracket | The two missing bits: press buttons, see what macOS drops; debounce slider | Report format in the repo |
| 4 | Adrian | Test-shop pages fanned and stamped, then 22/100 | Scan a bad shop: fix 14 findings one by one, score climbs from 22 | Real rules and weights, recomputed to the recorded 22/100 |
| 5 | BrewWeb | One browser cut into slats that flip between sites | Draggable divider and device frame across real builds | Captures of the live sites |
| 6 | Alvyn | Code breaks, is repaired, falls into a chart | Watch it write the analysis: question, code, failure, repair, chart | One newly recorded run on a dataset of the owner's own |

Each case also has: full-bleed hero, lede and inspector, goal / challenge / result, one or two supporting modules, next project. A results strip appears only where a number has evidence. Messages with web addresses render as inert text, never links.

Services map to proof: AI agents (coco), Back-end systems (Skynet), Data analysis (Alvyn), Web apps (Adrian), Mac apps (Sidestep).

## 3. Draft copy for approval

These are proposals, not facts about the owner.

- Hero offers: AI agents / Data pipelines / Full-stack apps
- Hero line: "I build AI agents and data tools, then try hard to break them."
- Light-state lede: "Models guess. I keep score."
The manifesto keeps the reference's five beats, in our own words:
- Manifesto 1: "MODELS CHANGE EVERY WEEK." with tool names rolling behind it
- Manifesto 2: "RIGOUR STAYS." with RIGOUR selected and locked
- Manifesto 3: "DATA ENGINEER", DATA retyped as AI, "CALL ME AN" written above
- Manifesto 4: "> Anyone can call an API." / "Few check the ANSWER." with the focus landing on ANSWER
- Manifesto 5: "The model makes it quick." multiplies into rows, then "I make sure it's RIGHT."
- About rotator, "I check for": leaks / drift / bad joins / injections / silent failures
- Contact title: "Bring the hard part."

## 4. Technical approach

| Decision | Choice | Why |
|---|---|---|
| Framework | Keep Next.js 16, React 19, TypeScript, plain CSS. Static output, no server code | Already deployed; nothing here needs a backend, so no back-end reviewer |
| Motion | GSAP with SplitText, plus Lenis (both installed) | The reference uses the same two libraries |
| Pinning | CSS `position: sticky`; sections read their own progress from the scroll position | Avoids jump bugs, and no ScrollTrigger to download |
| Hero inversion | Tested and working. Two stacked copies of the headline: one with `color-burn`, one with `difference`. Colours match exactly on dark and on the figure. Pass/fail colour check at M1. Fallback order: ink copy clipped to the silhouette, then WebGL | No 185 KB three.js. Held about 60 fps in Chrome at both sizes |
| Hero layer order | Background, 3D ring with silhouette at depth 0, light ground with circular clip, burn text, difference text, then rim, square and buttons, all siblings in one sticky stage | Never put overflow, filter, clip-path or blend on the 3D world, or transform, opacity or z-index on a wrapper of the text: each breaks the effect |
| Tool ring | CSS 3D scene (`preserve-3d`) with the silhouette as a plane at depth 0, so cards pass behind and in front of it | True depth without WebGL |
| Silhouette | Photo mask redrawn as one smooth SVG path: no collar spike, rebuilt shoulders extending below the frame, real hair tufts kept | The raw mask is angular and loses the shoulders at hero scale |
| Background room and grids | CSS gradients in perspective | Nothing to run |
| Particle name, portrait dots | Small 2D canvases, paused off screen | |
| Case overlay | Real links plus `history.pushState` and one overlay host on the home page; direct visits get the full static page | Tested: Next.js intercepting routes remove the overlay instantly on Back, which kills the closing animation |
| Mobile viewport | Pins sized in `lvh`, content placed by `svh`, `overflow-x: clip` on ancestors | Avoids iOS address-bar jumps |
| Intro start | Inline head script sets state before first paint, with a CSS timeout that reveals everything if JS fails | No hero flash, never a blank page |
| Film | A dev-only page plays the film on a fixed clock; a script records frames in Chrome and encodes with ffmpeg. Audio rendered from the same synth code | Free and repeatable |
| Fonts | JetBrains Mono through `next/font`. Satoshi's licence allows self-hosting but forbids redistribution through a repository, so a prebuild script downloads it into a git-ignored folder | Legal in a public repo |
| State | Animation writes to refs and CSS variables, never React state per frame | Smoothness |
| No JS / reduced motion | Content is server-rendered and visible by default; hidden start states are added only once JS runs. The hero is the exception: without JS it is its first picture. Reduced motion: no intro, no Lenis, stacked manifesto, still cards | |

Feel details, each owned by a PR: rest points between hero scenes and wheel lead cap (2, 4); ring slows on hover, spins on click, speeds up with scroll (3); name glitch, grain, focus brackets (3); card tilt with live size chip (7).

Accessibility from the first PR, not at the end: keyboard control for every toy, visible pause-motion control, 12 px minimum type, no lavender text on light, at most 3 flashes per second, reduced motion and focus checked in every PR.

Budgets: framework plus at most 70 KB (brotli) of our own JS on first load, everything below the fold lazy-loaded; first visit under 1.5 MB before any film plays; LCP under 2.5 s on a mid-range phone profile; no long task over 200 ms.

## 5. Folder structure

```
src/
  app/                 routes only: layout, page, work/[slug], sitemap, robots, og image
  components/
    chrome/            HUD, nav, menu, cursor, sound toggle, stairs
    intro/  hero/  work/  manifesto/  services/  about/  contact/  film/
    cases/             shared template + one folder per project toy
    ui/                selection frame, button, eyebrow, chips, text reveal
  content/             site.ts, projects.ts, toys/ (verified JSON)
  lib/                  motion setup, ticker, visibility, audio
  styles/              tokens.css, base.css, one file per section
public/                media only (work/, portrait, film, icons, resume)
scripts/               silhouette tracing, film render, font download
tests/                 smoke test
docs/                  PLAN (RESUME, research/ and handoffs/ are local only)
```

Every old component, style and screenshot that is not reused is deleted in the first PR.

### What was built differently
- Case studies are normal pages at `/work/<slug>` with a view transition from the card. There is no overlay, so Back, sharing and no-JS work without extra code.
- No page-transition stairs: the card opening into its page does that job.
- Folder names follow the site: `method/` and `case/` (shared template, one folder per project), no `ui/` or `toys/`.
- Each project page loads only its own toys (`case/toys.ts`). Pictures load when they are near, card scenes when the reader is close.

## 6. Milestones and PRs

All PRs go into `redesign`. Each merge updates one fixed preview link.

| Milestone | PRs | Done when |
|---|---|---|
| M0 Base | 1 clean slate, redirects, fonts, CI, CodeRabbit config, docs. 2 motion base, HUD, nav | CI green, empty shell matches HUD and nav |
| **M1 Hero** | 3 silhouette, resting hero, tool ring: **link sent to the owner early for a Safari and phone check**. 4 scroll states and light wipe. 5 intro | Colour check passes. **STOP: owner reviews the hero.** Card stills are shown too if ready, but do not delay it |
| M2 Work | 6 mobile menu, cursor. 7 work header, cards, overlay, plain page for every project. 8 scenes 1-3. 9 scenes 4-6 | Side-by-side at 1440 and 390; no card leads to a 404 |
| M3 Middle and end | 10 manifesto timeline, beats 1-3. 11 beats 4-5. 12 services. 13 about. 14 contact and footer | Whole home page scrolls start to end |
| M4 Cases | 15 template, coco. 16 Skynet. 17 Sidestep. 18 Adrian. 19 BrewWeb. 20 Alvyn | Every card opens; every URL works directly |
| M5 Film and sound | 21 film and player. 22 sound | Both cuts play; sound off by default. Film buttons stay hidden until now |
| M6 Finish | 23 performance, SEO, security headers, 404, README, remaining differences | Definition of done met. **STOP: owner approves go-live** |

Timeline (estimate, working time only, excluding waits for the owner): first hero link about 2 hours after approval, full hero stop about 3 to 4 hours, everything about 12 to 15 hours, spread over several usage windows.

QA sizes: 1440 and 390 against the reference; also 768, 1024, 1920 and landscape phone.

Audits run after PRs 4, 7, 11, 14, 18, 20 and 23. QA and oversight run at every milestone. The Graphify graph is built after PR 7 and refreshed at milestones.

### How PRs are checked
- GitHub does not let an author approve their own PR, so the reviewer posts `Review: APPROVE @ <commit>` as a comment and the merge is tied to that commit. `redesign` requires a PR and green CI.
- CI: type generation and type check, ESLint, build, a check that only AvraCodes authored the commits, then a Chromium smoke test against the built site at 1440 and 390: all pages and old URLs resolve, no console errors, no sideways scroll, content visible with reduced motion and without JavaScript, intro skips, menu and overlay work by keyboard and Back, JS weight within budget.
- CodeRabbit reviews PRs into `redesign` with its auto-fix commits turned off. Dependabot: alerts only.
- Node pinned to 24.x everywhere. The Satoshi download checks a fixed file hash and fails the build rather than silently changing the font.

### What stays out of the public repo
`docs/RESUME.md`, `docs/research/` and `docs/handoffs/` stay on this Mac, git-ignored. Reference screenshots, private notes and the original photo live outside the repo. Final film cuts are committed once; drafts never.

### Old links
`/work/alvyn`, `/work/brewweb`, `/work/skynet` and the resume path keep working. `/work/job-queue` and `/work/geodisha` go to the work section. The older `/projects` and `/about` redirects are repointed to the new sections.

### Go-live and rollback
One merge commit from `redesign` into `main`, after the owner approves. Rollback is a revert of that merge; tag `v2-data-issue` and the last old deployment ID are kept as well. The daily-activity workflow, `.activity` and the README timestamp marker are kept working. `main` gets protection only against force pushes and deletion, so the workflow can still push.

## 7. Risks

| Risk | Plan |
|---|---|
| Blend mode or CSS 3D stutters on Safari or phones | Measured at M1 before anything is built on it; WebGL fallback above |
| Mobile checked only in emulation | Owner opens the M1 preview on a real phone |
| Site reads as a copy of the reference | Match layout and motion, but own words, silhouette, media and toys. No footer credit (owner asked to remove it) |
| Synthetic or recorded demos mistaken for live ones | Labelled on screen |
| Main keeps moving (activity commits) | They touch only `.activity` and `README.md`; main is merged into `redesign` before go-live, and the README keeps its timestamp marker |
| Film quality without footage | Built from site scenes and the portrait; the site works without it, so it can ship later |

# Resume here

For Claude: when a Claude chat runs out of usage, a new Claude chat continues from this file alone. Codex does not use this file; its tasks are in `docs/handoffs/`, one self-contained prompt per task. Public repo: no private information here.

## Goal
Rebuild the portfolio so its design, layout, motion and polish match diegogomes.nl as closely as possible, with Avra's own content, code and media. The old design ("The Data Issue") is fully replaced.

## State on 2027-01-01
Plan approved by the owner, Skynet included. Building milestone M1, the hero.

- Done: research, plan, backup tag `v2-data-issue`, hero feasibility test, demo data from Codex.
- In progress: see the open pull requests on GitHub, in the order of PLAN.md section 6.
- Codex owns the whole Selected work section. Output: `/Users/avra/portfolio/codex/work-section/`. Review it, then port it in PRs 7 to 9.
- Next stop for the owner: the hero preview.

## Rules that are easy to miss
- Three stops for the owner: the plan, the hero preview, go-live. Nothing reaches `main` before the full preview is approved; `main` deploys to production.
- Small PRs into `redesign`. CI must pass and the code reviewer must approve. Commits only as AvraCodes, with no Co-Authored-By lines.
- Real content only. Missing facts are questions for the owner.
- Ask before spending any credits.
- Save progress screenshots in `/Users/avra/portfolio/screenshots` and link them.
- Satoshi font files must not be committed: its licence forbids redistribution through a repository.
- The Daily Activity workflow is paused until 2027-01-04 18:25 IST and does not resume by itself. Run `gh workflow enable daily-activity.yml -R AvraCodes/portfolio` then. Keep its file, `.activity`, and the README timestamp marker.

## Places
| What | Where |
|---|---|
| Redesign worktree, branch `redesign` | `/Users/avra/portfolio/Portfolio-redesign` |
| Main checkout with the owner's uncommitted edits. Do not touch | `/Users/avra/portfolio/Portfolio` |
| Private notes, question list, reference screenshots | `/Users/avra/portfolio/private-notes` |
| Production | https://portfolioavra.vercel.app |

## Decisions
- No server code. Keep Next.js, GSAP and Lenis; the reference uses GSAP and Lenis too.
- Hero uses real HTML text rather than WebGL if the test passes; otherwise WebGL.
- Projects, in order: coco, Skynet, Sidestep, Adrian, BrewWeb, Alvyn.
- Owner approved the draft copy in PLAN.md section 3 and a footer credit to the reference designer.
- Facts about experience, and open questions, are in the private question list, not here.
- Film and sound are made in code, with no paid generation.

## Run it
`npm install`, then `npm run dev`. Before a PR: `npm run typecheck`, `npm run lint`, `npm run build`, `npm test`.

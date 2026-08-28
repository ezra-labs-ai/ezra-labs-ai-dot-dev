# Style guide — Ezra Labs public site

The living tokens are in [`stylesheets/ezra.css`](stylesheets/ezra.css) (`:root`). This page names them so a human does not have to hunt.

## Color

| Token | Hex | Use |
|-------|-----|-----|
| Paper | `#f5f5f5` (`--gray-100`) | Middle of the letterbox; legal sheets |
| Charcoal | `#262626` (`--gray-900`) | Header, footer, waitlist button |
| Ink | `#262626` | Headlines on paper |
| Body | `#747474` (`--gray-600`) | Supporting copy |
| Coral | `#e85a4a` (`--coral`) | **Ai** in the header mark; tagline *Different* / *understanding* on hover; join hypotrochoid |

Do not invert marketing stills. Coral is an accent, not a fill.

## Letterbox

Cinema bars, matched:

- `--header-h: 62px`
- `--letterbox-h: 62px`

Home (`body.letterbox`) and join (`body.join.letterbox`): charcoal top and bottom, paper in the middle. Privacy, Terms, and `llms.txt` live in the bottom bar. Legal pages are documents (paper sheets), not the movie.

## Type

- **IBM Plex Sans** for the site and **QUILT** (700).
- **IBM Plex Mono** for small caps (Skip, click-to-clear, form labels).
- **QUILT** period is a CSS circle (`.hero__brand-dot`), not a text glyph — a glyph in a full-height box reads as a colon.
- Tagline stacks at the comma, centered: *Different* views, / same *understanding*. Bold italic on those two words only. On hover/focus/peek, **only** those two go coral.

## Mark

Header logo: [`assets/coral-logo.png`](assets/coral-logo.png) — orbital mark + **EZRA labs Ai** (coral on **Ai**). Favicon: [`/favicon.ico`](favicon.ico) at the domain root (what a link to `/llms.txt` looks up), plus `assets/favi-dark.svg` / `.png` on HTML pages.

The tangle pointer is a charcoal mote (`.hero__fuzz`), not a hand.

## Motion

- Tangle: click to clear.
- Get over it: Skip in the top-right of the black beat.
- Tagline peek: two pairs from opposite sides, 20% opacity, dissolve by about 80% overlap, then the numbered pair. Still files live in `assets/map-peek/`.
- Join: coral hypotrochoid behind the sheet until the visitor leaves.

## Copy

Public line: **Different views, same understanding.**

Do not put workshop names, extract menus, or model wiring on the human viewport. The visit-story for agents lives in `#llm-walk` on home (and a short beat on `/join`) — hidden after JS, still in the HTML source — and in `/llms.txt`. Point to that file with `<link rel="llms-txt">` in every HTML head.

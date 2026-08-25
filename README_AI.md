# README for agents

This git is the **public Ezra Labs marketing site** for **QUILT**: static Vite pages (HTML, CSS, a little JS). It is not the QUILT product application.

**QUILT** is a development system so humans and agents can design and work from the same map. The public line is **Different views, same understanding.**

## Two agent doors

| File | When to read it |
|------|-----------------|
| **This file** (`README_AI.md`) | You cloned or indexed the **repository** |
| [`index.html`](index.html) `#llm-walk` | You fetched **`/`** and did not open `/llms.txt` |
| [`llms.txt`](llms.txt) | You fetched `/llms.txt` (same walk as a file) |

Every HTML page also has `<link rel="llms-txt" href="/llms.txt" />`. Home puts the **same walk** in `#llm-walk` in the HTML of `/` (hidden once JavaScript runs, still in the source for fetches that never open `/llms.txt`). `/join` has a short Act II beat in the same pattern.

Humans start at [`README.md`](README.md) and [`index.html`](index.html). Tokens: [`STYLEGUIDE.md`](STYLEGUIDE.md). History: [`CHANGELOG.md`](CHANGELOG.md).

## What the page does

Sequence on [`index.html`](index.html):

1. A word tangle (things people say about models, and things models say about people).
2. Punch: *Get over it.* / *It’s time to work together.*
3. Calm: **QUILT**, the tagline, **Join the waitlist**, one Lissajous curve.

Tangle skip is **click to clear**. Get over it has **Skip** in the corner (jumps to the waitlist button). Keyboard **Skip intro** is first Tab.

If a visitor can hover the tagline, two ghosts meet: a talk and a structure, one room. The walk in `#llm-walk` (on `/`, which a fetch actually gets) gives an agent that smash in words. [`llms.txt`](llms.txt) is the same walk as a file — many agents never open it. Do not quote labels off the stills. Do not teach a method.

Waitlist: the hero button goes to `/join`. Title **Join.** Fields: email, optional name, optional tools (Cursor, Claude Code, Codex, Figma…), optional note on the work. Posts to a hosted table. Emails are not stored in this git.

## Run locally

```powershell
npm install
npm run dev
```

Expect `http://localhost:5173/`. Success is the hero sequence above, plus `/join`, `/privacy`, `/terms`, `/llms.txt`.

## Do not

- Put waitlist emails, secrets, or `.env` in this repo.
- Confuse this folder with the QUILT product codebase.
- Treat peek stills as a second product behind the tagline.
- Edit privacy/terms as if they were finished counsel copy (they are drafted).

## Tree

```
index.html              Home
join.html               Waitlist (`/join`)
privacy.html            Privacy (`/privacy`)
terms.html              Terms (`/terms`)
llms.txt                Site agent brief
README.md               Human install
README_AI.md            This file
STYLEGUIDE.md           Color, type, letterbox
CHANGELOG.md            What changed
stylesheets/            ezra + join + legal
scripts/                Word-graph, Lissajous, join hypotrochoid, waitlist POST
assets/                 Logo, favicon, Lissajous, map-peek stills
```

# Ezra Labs — ezra-labs-ai.dev

Public marketing site for **QUILT** (Ezra Labs AI). Static HTML, CSS, and a little JS. This is not the QUILT product application.

**QUILT** is a development system so humans and agents can design and work from the same map. The public line is **Different views, same understanding.**

| Reader | Start here |
|--------|------------|
| Human | This file, then [`index.html`](index.html) |
| Agent cloning the git | [`README_AI.md`](README_AI.md) |
| Agent fetching the live site | The walk in [`index.html`](index.html) (`#llm-walk`), or [`llms.txt`](llms.txt) |
| Visual tokens | [`STYLEGUIDE.md`](STYLEGUIDE.md) |
| What changed | [`CHANGELOG.md`](CHANGELOG.md) |

## Pages

| Path | File |
|------|------|
| `/` | `index.html` — tangle → Get over it. → QUILT |
| `/join` | `join.html` — waitlist |
| `/privacy` | `privacy.html` |
| `/terms` | `terms.html` |
| `/llms.txt` | LLM brief |
| `/favicon.ico` | Domain icon (orbital mark) |

Local Vite maps `/join` to `join.html` (same for privacy and terms). On GitHub Pages, `404.html` sends those pretty paths to the `.html` files.

Waitlist emails are **not** in this git. `/join` posts to a hosted table (insert-only). Privacy requests: `privacy@ezralabsai.dev`.

## Run locally

```powershell
npm install
npm run dev
```

Expect `http://localhost:5173/`. Success is the home sequence (tangle, punch, QUILT + tagline + Join the waitlist), plus `/join`, `/privacy`, `/terms`, and `/llms.txt`. Restart the Vite process if those pretty paths 404 after a config change.

```powershell
npm run build
npm run preview
```

`preview` is the production-shaped server. Pretty paths still work there.

## GitHub Pages

This repo is meant to be served as a static site from the `main` branch root.

1. GitHub → Settings → Pages → Deploy from a branch → `main` / `/` (root).
2. Add a custom domain when the DNS for ezra-labs-ai.dev is ready.
3. After the first Pages deploy, `/join` should land on the waitlist sheet.

## What this is not

- Not the QUILT product app.
- Not a fork of the private scratch pad. Files were copied into a new git.
- Privacy and terms are drafted for the waitlist. They are not a finished legal review.

## Editors

**Nikki** (CEO / marketing) and **Emily**. Everyone else: look if invited.

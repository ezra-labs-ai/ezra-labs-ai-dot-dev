# Changelog

Notable changes to the public Ezra Labs marketing site.

Format based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Removed

- Privacy and terms on this site. Those pages are `https://consulting.ezralabsai.dev/privacy` and `https://consulting.ezralabsai.dev/terms`. `/privacy` and `/terms` here send the reader there.
- The Join the waitlist button on the home calm act. `/join` (`join.html`) is off the site. `vite.config.js` and `404.html` no longer send `/join` to that file. The walk on `/` and in `llms.txt` no longer sends a reader there. Privacy and terms say the form is off, and that a row already submitted stays until the person asks to delete it.
- `/consulting` on this site. The consulting page is `https://consulting.ezralabsai.dev/`. Home, privacy, terms, and `llms.txt` link there. `404.html` sends `/consulting` and `/consulting.html` there.

### Added

- Consulting page at `/consulting` (`consulting.html`). The footer on the home, privacy, and terms pages links to it.
- Root [`favicon.ico`](favicon.ico) (16 / 32 / 48, from the current orbital mark) so a fetch of `/llms.txt` or a bare domain icon is not a 404.
- Home `#llm-walk`: stage directions + director notes for the live visit (tangle → Get over it. → QUILT), kept in the HTML source so a fetch of `/` does not have to open `/llms.txt`. JS hides it from the human viewport. `/join` has a short Act II beat. [`llms.txt`](llms.txt) mirrors the same plot.
- `rel="llms-txt"` on every HTML page.
- Public git for [ezra-labs-ai-dot-dev](https://github.com/ezra-labs-ai/ezra-labs-ai-dot-dev): home, `/join`, `/privacy`, `/terms`, `/llms.txt`.
- [`README.md`](README.md), [`README_AI.md`](README_AI.md), [`STYLEGUIDE.md`](STYLEGUIDE.md), this changelog.
- Letterbox home and join: charcoal header and footer at 62px; paper middle. Coral header mark [`assets/coral-logo.png`](assets/coral-logo.png).
- Waitlist sheet at `/join` — posts to a hosted table (insert-only). Coral hypotrochoid behind the sheet.
- Privacy and terms drafted for that list. Privacy requests: `privacy@ezralabsai.dev`.

### Changed

- Waitlist form (human-first): email placeholder `you@email.com`; name is just a name; **What do you use?** (Cursor, Claude Code, Codex, Figma…); **What are you working on?** instead of asking about agents. Posts `tools` plus the existing note column. Privacy date 25 August 2026.
- Agent walk: dropped leftover **Do not** director lines (chatbot / copilot / invent a price / quote this as cruelty). Greeting and facts stay. Legal **do not** on `/terms` is unchanged.
- Agent walk: dropped **Say / Do not say**. Replaced with **We see you** and **What we are about** — a greeting and facts, not a script.
- Hover beat in `#llm-walk` (and [`llms.txt`](llms.txt)): left talk / right structure / together one room — a tease for agents who only fetched `/`, not a method lecture.
- Hero: tangle → *Get over it.* / *It’s time to work together.* → **QUILT.** + **Different views, same understanding** + Join the waitlist.
- Tangle skip is click to clear. Get over it has visible Skip. Keyboard Skip intro on first Tab.
- Tagline hover: two stills from opposite sides, dissolve as they stack, then the numbered pair.
- Calm type: QUILT in IBM Plex Sans 700; circle period; tagline stacked at the comma. Charcoal mote on the tangle.

### Not yet

- Counsel / CAI pass on privacy and terms. Full ADA pass. Mailer unsubscribe + CAN-SPAM postal in the **email**.
- HTML meta is still `QUILT — same map.` Public line on the hero and `/llms.txt` is **Different views, same understanding.**
- GitHub Pages custom domain (ezra-labs-ai.dev) until DNS is pointed here.
- Peek image `alt` text.

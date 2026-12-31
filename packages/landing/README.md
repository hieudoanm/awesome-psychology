# @awesome-psychology/landing

Static site for the awesome-psychology directory — Next.js 16 App Router,
Tailwind CSS 4 + DaisyUI 5, `output: "export"` → `out/` → GitHub Pages at
<https://hieudoanm.github.io/awesome-psychology/>.

Routes: `/` (directory), `/collections`, `/resources/[slug]`, and `/news` — a
Hacker News–style feed sourced from `public/data/news.csv` (hand-curated rows
curated around psychology education, assessment, cognitive training and research
tooling). `resources.csv`/`collections.json` under `public/data/` are generated
mirrors — see `packages/data` export scripts; `news.csv` is edited by hand.

See [AGENTS.md](AGENTS.md) for commands and conventions.

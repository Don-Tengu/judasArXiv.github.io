# JudasArXiv — LLM-Driven Blog & Knowledge Base

A purely LLM-driven personal blog and **LLM Wiki** built around a flat filesystem with a **Recursive TOC DAG** (`wiki/index.md` $\rightarrow$ `wiki/tocs/` $\rightarrow$ `wiki/notes/`).

## Structure

- `AGENTS.md` — Compiler, writer, and curation rules (`ingest`, `write`, `query`, `lint`) for any LLM coding agent.
- `raw/` — Immutable source inputs (`papers/`, `articles/`, `snippets/`). Never edited by the LLM.
- `wiki/` — LLM-compiled knowledge base **and** published blog content:
  - `wiki/index.md` — Root Table of Contents (site home page).
  - `wiki/tocs/` — Non-leaf TOC Markdown files (`type: toc`), linking child TOCs and leaf notes.
  - `wiki/notes/` — Reusable leaf note Markdown files (`type: note`).
  - `wiki/log.md` — Internal append-only audit trail.
  - `wiki/templates/` — Schemas for `toc.md` and `note.md`.
- `scripts/lint_wiki.py` — Deterministic validator checking frontmatter, duplicate slugs, `[[wikilinks]]`, reachability from `wiki/index.md`, TOC cycles, and un-ingested `raw/` files.
- `site/` — Private study static site generator (Node.js) that renders `wiki/index.md`, `wiki/tocs/*.md`, and `wiki/notes/*.md` to `site/dist/`.
- `public-blog/` — Public-facing blog with a kinetic full-screen Topic Stage + sliding post panel (`←` / `→` switching, Enter/click to open, neutral light/dark palette, English UI, and `English` / `繁體中文` article switcher) rendered from `public-blog/posts/` to `public-blog/dist/`.

## Common Commands

```bash
# 1. Lint the knowledge base (reachability, TOC cycles, wikilinks, frontmatter, raw coverage)
python3 scripts/lint_wiki.py

# 2. Build & preview the private study wiki (http://localhost:4321)
node site/build.mjs
node site/dev.mjs

# 3. Build & preview the public-facing blog (http://localhost:4322)
node public-blog/build.mjs
node public-blog/dev.mjs

# 4. Run tests
node --test site/tests/build.test.mjs
node --test public-blog/tests/build.test.mjs
```

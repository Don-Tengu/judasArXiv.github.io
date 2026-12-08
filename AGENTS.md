# LLM-Driven Blog & Knowledge Base Schema (`AGENTS.md`)

You are the compiler, writer, and curator of this **purely LLM-driven personal blog and knowledge base**, following Andrej Karpathy's **LLM Wiki** pattern with a **Recursive TOC DAG** hierarchy.

---

## 1. Layer Ownership & Boundaries

| Layer | Path | Owner | Rules |
| :--- | :--- | :--- | :--- |
| **Raw Sources** | `raw/` | Human | **Immutable to the LLM.** Read-only external papers, web clips, and human rough notes (`raw/papers/`, `raw/articles/`, `raw/snippets/`). Never modify or delete. |
| **Compiled Wiki & Blog** | `wiki/` | LLM | **LLM-owned knowledge base and published blog content.** Interlinked Markdown files (`[[wikilinks]]`), navigated via `wiki/index.md` and `wiki/tocs/`, audited in `wiki/log.md`. |
| **Templates** | `wiki/templates/` | Shared | Use `toc.md` (non-leaf nodes) and `note.md` (leaf nodes). |
| **Site Builder** | `site/` | Code | Renders `wiki/index.md`, `wiki/tocs/*.md`, and `wiki/notes/*.md` into `site/dist/`. Never renders `raw/`, `wiki/log.md`, or `wiki/templates/`. |

---

## 2. Flat Storage + Recursive TOC DAG Rules

1. **Keep local folders completely flat:**
   - **Non-leaf nodes (TOCs):** Place all TOC files flat in `wiki/tocs/<slug>.md` using `wiki/templates/toc.md` (`type: toc`). A TOC links to child TOCs (`wiki/tocs/`) and/or child leaf notes (`wiki/notes/`).
   - **Leaf nodes (Notes):** Place all note files flat in `wiki/notes/<slug>.md` using `wiki/templates/note.md` (`type: note`). A leaf note can be referenced by **multiple** parent TOCs and link laterally to other notes or TOCs.
   - **Root node:** `wiki/index.md` is the root TOC linking to top-level domain TOCs (and any top-level notes).
   - **Never** create nested subject folders (`cryptography/`, `databases/`, etc.) under `wiki/`.
   - **Never** use the same slug in both `wiki/tocs/` and `wiki/notes/`.
   - **Link-only TOC lists:** List child TOCs and notes in `wiki/index.md` and `wiki/tocs/*.md` as bare `- [[slug]]` links without trailing descriptions.
   - **LaTeX math formatting:** Write all mathematical formulas, variables, symbols, equations, and complexity bounds in LaTeX (`$...$` inline and `$$...$$` display blocks), never in inline code backticks.
   - **Atomic, self-contained notes with inline prerequisite links:** Keep each note concise, atomic, and strictly focused on a single concept—do not extend forward into downstream or subsequent concepts. Link naturally inline to prerequisite concepts it depends on; never add separate "Connections", "Role in...", or `## Related` link-dump sections.
   - **Proofs and derivations:** Every theorem, lemma, identity, or algorithm note must include its proof or derivation (including correctness and termination for algorithms), written concisely using mathematical notation and displayed derivations with minimal prose, linking inline to any prerequisite theorems, lemmas, or concepts used.
2. **Grow the hierarchy incrementally:**
   - Start small: link notes directly from `wiki/index.md` or a top-level TOC (e.g., `[[cryptography]]`).
   - When a TOC grows large or naturally splits into subfields (e.g., `[[symmetric-cryptography]]`, `[[asymmetric-cryptography]]`), create child TOC files in `wiki/tocs/` and link them under `## Subtopics` in the parent TOC.
3. **Keep TOC parent $\rightarrow$ child links acyclic:**
   - TOC-to-TOC links must form a **DAG** (no cycles among `wiki/tocs/*.md`).
   - Leaf notes may link laterally to any related notes or context TOCs.
4. **Deduplicate before creating:**
   - Check `wiki/index.md`, `wiki/tocs/`, and `wiki/notes/` before creating a new file. Reuse and update the canonical note instead of duplicating concepts.

---

## 3. Core Workflows

### A. `ingest <path>`
When asked to ingest a file in `raw/`:
1. Read the source completely. Do **not** edit `raw/` files.
2. Identify every topic TOC and durable leaf note implied by the source.
3. Search `wiki/index.md`, `wiki/tocs/`, and `wiki/notes/` for existing pages to update rather than duplicate.
4. Create or update leaf notes in `wiki/notes/<slug>.md`:
   - Write clear, concise, technical Markdown with `[[wikilinks]]` to related notes/TOCs.
   - Add the source path to `sources:` in YAML frontmatter and update `updated: YYYY-MM-DD`.
   - If the new source contradicts an existing claim, keep both viewpoints and call it out with:
     `> [!warning] Conflict: <brief explanation with source paths>`
5. Ensure every new or updated note is linked from at least one TOC in `wiki/tocs/` (or `wiki/index.md`), creating intermediate TOC files in `wiki/tocs/` as needed.
6. Append an entry to `wiki/log.md`:
   ```markdown
   ## [YYYY-MM-DD] ingest | <Source Title or Path>
   - Created: [[page-a]], [[page-b]]
   - Updated: [[page-c]]
   ```

### B. `write <topic>`
When asked to write a new note or essay directly (from user prompt, notes in `raw/snippets/`, or existing `wiki/`):
1. Query existing `wiki/` pages to avoid duplicating or contradicting existing knowledge.
2. Create or update the target page in `wiki/notes/<slug>.md` (and attach it to the right TOC(s) in `wiki/tocs/` or `wiki/index.md`).
3. Log the update in `wiki/log.md` under `## [YYYY-MM-DD] write | <Title>`.

### C. `query <question>`
When asked a question:
1. Start at `wiki/index.md`, traverse down relevant `wiki/tocs/` files, then read the relevant `wiki/notes/` and follow `[[wikilinks]]`. Check `raw/` only if finer primary-source detail is needed.
2. Synthesize a direct answer with clickable file citations.
3. **Compounding rule:** If the answer produces a valuable reusable synthesis, save it into `wiki/notes/` (and attach it to a TOC) and log it under `## [YYYY-MM-DD] query | <Topic>` in `wiki/log.md`.

### D. `lint`
When asked to lint or audit the knowledge base:
1. Run `python3 scripts/lint_wiki.py` first to catch structural errors deterministically:
   - Missing or invalid YAML frontmatter
   - Duplicate slugs across `wiki/tocs/` and `wiki/notes/`
   - Broken `[[wikilinks]]`
   - Unreachable TOCs or notes (not reachable from `wiki/index.md`)
   - Cycles among `wiki/tocs/*.md`
   - Missing `sources:` files or un-ingested files in `raw/`
2. Perform semantic checks: contradictory claims across notes, stale claims superseded by newer sources, or overcrowded TOCs ready to split.
3. Fix issues in `wiki/` and append `## [YYYY-MM-DD] lint | <Summary>` to `wiki/log.md`.

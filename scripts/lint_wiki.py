#!/usr/bin/env python3
"""Deterministic DAG & health-check linter for the Recursive TOC LLM Wiki."""

from __future__ import annotations

import re
import sys
from collections import deque
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
WIKI_DIR = ROOT / "wiki"
TOCS_DIR = WIKI_DIR / "tocs"
NOTES_DIR = WIKI_DIR / "notes"
RAW_DIR = ROOT / "raw"

TOC_REQUIRED_KEYS = {"title", "type", "updated"}
NOTE_REQUIRED_KEYS = {"title", "type", "updated", "sources"}

FENCED_CODE_RE = re.compile(r"```[\s\S]*?```", re.MULTILINE)
INLINE_CODE_RE = re.compile(r"`[^`\n]+`")
WIKILINK_RE = re.compile(r"\[\[([^\]\n]+)\]\]")


def parse_frontmatter(text: str) -> tuple[dict[str, object], str]:
    """Parse simple YAML frontmatter without external dependencies."""
    if not text.startswith("---\n"):
        return {}, text
    end = text.find("\n---\n", 4)
    if end == -1:
        return {}, text

    raw_yaml = text[4:end]
    body = text[end + 5 :]
    data: dict[str, object] = {}
    current_key: str | None = None

    for raw_line in raw_yaml.splitlines():
        if not raw_line.strip() or raw_line.lstrip().startswith("#"):
            continue
        if raw_line.startswith("  - ") or raw_line.startswith("- "):
            if current_key is not None and isinstance(data.get(current_key), list):
                item = raw_line.split("-", 1)[1].strip().strip("\"'")
                data[current_key].append(item)
            continue
        if ":" not in raw_line:
            continue
        key, val = raw_line.split(":", 1)
        key = key.strip()
        val = val.strip()
        current_key = key

        if val == "":
            data[key] = []
        elif val.startswith("[") and val.endswith("]"):
            inner = val[1:-1].strip()
            data[key] = [v.strip().strip("\"'") for v in inner.split(",") if v.strip()]
        elif val.lower() in {"true", "false"}:
            data[key] = val.lower() == "true"
        else:
            data[key] = val.strip("\"'")

    return data, body


def extract_wikilink_targets(markdown_body: str) -> list[str]:
    """Extract target slugs from [[slug#heading|alias]] outside code blocks."""
    cleaned = FENCED_CODE_RE.sub("", markdown_body)
    cleaned = INLINE_CODE_RE.sub("", cleaned)
    targets: list[str] = []
    for match in WIKILINK_RE.finditer(cleaned):
        raw_target = match.group(1).split("|", 1)[0].split("#", 1)[0].strip()
        if raw_target:
            targets.append(Path(raw_target).stem)
    return targets


def collect_pages() -> tuple[dict[str, tuple[str, Path]], list[str]]:
    """Collect all TOCs and Notes, enforcing unique slugs across both folders."""
    pages: dict[str, tuple[str, Path]] = {}
    errors: list[str] = []

    for kind, folder in (("toc", TOCS_DIR), ("note", NOTES_DIR)):
        if not folder.exists():
            continue
        for path in sorted(folder.glob("*.md")):
            slug = path.stem
            if slug in pages:
                _, prev_path = pages[slug]
                errors.append(
                    f"Duplicate slug '{slug}': {prev_path.relative_to(ROOT)} and {path.relative_to(ROOT)}"
                )
            else:
                pages[slug] = (kind, path)

    return pages, errors


def find_toc_cycles(toc_adj: dict[str, list[str]]) -> list[str]:
    """Detect cycles in parent-TOC -> child-TOC links via 3-color DFS."""
    state: dict[str, int] = {}  # 0=unvisited, 1=visiting, 2=done
    errors: list[str] = []

    def dfs(node: str, trail: list[str]) -> None:
        state[node] = 1
        for nxt in toc_adj.get(node, []):
            nxt_state = state.get(nxt, 0)
            if nxt_state == 1:
                cycle_start = trail.index(nxt)
                cycle = " -> ".join(trail[cycle_start:] + [nxt])
                errors.append(f"Cycle detected in TOC hierarchy: {cycle}")
            elif nxt_state == 0:
                dfs(nxt, trail + [nxt])
        state[node] = 2

    for toc_slug in sorted(toc_adj):
        if state.get(toc_slug, 0) == 0:
            dfs(toc_slug, [toc_slug])

    return errors


def find_reachable_from_root(root_links: list[str], adj: dict[str, list[str]]) -> set[str]:
    """Traverse from wiki/index.md across TOC and Note links to find reachable slugs."""
    visited: set[str] = set()
    queue: deque[str] = deque(root_links)
    while queue:
        slug = queue.popleft()
        if slug in visited:
            continue
        visited.add(slug)
        for nxt in adj.get(slug, []):
            if nxt not in visited:
                queue.append(nxt)
    return visited


def lint_repository() -> int:
    """Run all deterministic TOC DAG, wikilink, frontmatter, and source checks."""
    errors: list[str] = []
    warnings: list[str] = []

    pages, dup_errors = collect_pages()
    errors.extend(dup_errors)

    adj: dict[str, list[str]] = {slug: [] for slug in pages}
    toc_adj: dict[str, list[str]] = {slug: [] for slug, (kind, _) in pages.items() if kind == "toc"}
    cited_sources: set[Path] = set()

    index_path = WIKI_DIR / "index.md"
    root_targets: list[str] = []
    if not index_path.exists():
        errors.append("Missing wiki/index.md")
    else:
        for target in extract_wikilink_targets(index_path.read_text(encoding="utf-8")):
            if target not in pages:
                errors.append(f"wiki/index.md: broken wikilink [[{target}]]")
            else:
                root_targets.append(target)

    for slug, (kind, path) in pages.items():
        text = path.read_text(encoding="utf-8")
        fm, body = parse_frontmatter(text)
        required = TOC_REQUIRED_KEYS if kind == "toc" else NOTE_REQUIRED_KEYS
        missing = sorted(required - set(fm.keys()))
        if missing:
            errors.append(f"{path.relative_to(ROOT)}: missing frontmatter keys {missing}")
        elif fm.get("type") != kind:
            errors.append(
                f"{path.relative_to(ROOT)}: expected frontmatter type '{kind}', got '{fm.get('type')}'"
            )

        if kind == "note":
            sources = fm.get("sources", [])
            if isinstance(sources, list):
                for src in sources:
                    src_path = (ROOT / src).resolve()
                    if not src_path.exists():
                        errors.append(f"{path.relative_to(ROOT)}: missing source '{src}'")
                    else:
                        cited_sources.add(src_path)

        for target in extract_wikilink_targets(body):
            if target not in pages:
                errors.append(f"{path.relative_to(ROOT)}: broken wikilink [[{target}]]")
            elif target != slug:
                adj[slug].append(target)
                target_kind, _ = pages[target]
                if kind == "toc" and target_kind == "toc":
                    toc_adj[slug].append(target)

    errors.extend(find_toc_cycles(toc_adj))

    reachable = find_reachable_from_root(root_targets, adj)
    for slug, (_, path) in pages.items():
        if slug not in reachable:
            warnings.append(f"{path.relative_to(ROOT)}: unreachable from wiki/index.md")

    if RAW_DIR.exists():
        for raw_file in sorted(RAW_DIR.rglob("*")):
            if raw_file.is_dir() or raw_file.name.startswith("."):
                continue
            if raw_file.resolve() not in cited_sources:
                warnings.append(f"{raw_file.relative_to(ROOT)}: raw source not cited in any wiki note")

    toc_count = sum(1 for k, _ in pages.values() if k == "toc")
    note_count = sum(1 for k, _ in pages.values() if k == "note")
    print(
        f"Wiki TOCs: {toc_count} | Notes: {note_count} | Errors: {len(errors)} | Warnings: {len(warnings)}"
    )
    for err in errors:
        print(f"ERROR: {err}")
    for warn in warnings:
        print(f"WARN:  {warn}")

    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(lint_repository())

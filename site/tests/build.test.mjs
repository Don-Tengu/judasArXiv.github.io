import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { buildSite } from "../build.mjs";
import {
  extractWikilinkTargets,
  parseFrontmatter,
  renderMarkdown,
  renderMarkdownDocument,
  stripEmptyTocSections,
} from "../src/markdown.mjs";

test("parseFrontmatter parses strings, booleans, and lists", () => {
  const { data, body } = parseFrontmatter(`---
title: "RSA"
type: note
sources:
  - "raw/papers/rsa-1978.pdf"
---
# RSA
Public-key cryptosystem.`);

  assert.equal(data.title, "RSA");
  assert.equal(data.type, "note");
  assert.deepEqual(data.sources, ["raw/papers/rsa-1978.pdf"]);
  assert.match(body, /Public-key cryptosystem/);
});

test("renderMarkdown resolves TOC and Note wikilinks and ignores HTML comments", () => {
  const map = new Map([
    ["cryptography", { title: "Cryptography", url: "/tocs/cryptography/", kind: "toc" }],
    ["rsa", { title: "RSA", url: "/notes/rsa/", kind: "note" }],
  ]);
  const md = "<!-- [[ignored]] -->\nSee [[cryptography]] and [[rsa]] and [[missing]].";
  const html = renderMarkdown(md, map);

  assert.match(html, /href="\/tocs\/cryptography\/">Cryptography<\/a>/);
  assert.match(html, /href="\/notes\/rsa\/">RSA<\/a>/);
  assert.match(html, /<span class="wikilink-missing">missing<\/span>/);
  assert.deepEqual(extractWikilinkTargets(md), ["cryptography", "rsa", "missing"]);

  const doc = renderMarkdownDocument("## Overview\nText\n### Keygen\nMath", map);
  assert.equal(doc.headings.length, 2);
  assert.equal(doc.headings[0].id, "overview");
});

test("stripEmptyTocSections hides empty Subtopics/Notes headings while keeping populated ones", () => {
  const emptyToc = "Overview.\n\n## Subtopics\n\n## Notes\n";
  assert.equal(stripEmptyTocSections(emptyToc).trim(), "Overview.");

  const partialToc = "## Subtopics\n- [[symmetric-cryptography]]\n\n## Notes\n";
  const stripped = stripEmptyTocSections(partialToc);
  assert.match(stripped, /## Subtopics/);
  assert.doesNotMatch(stripped, /## Notes/);
});

test("renderMarkdown preserves inline and display LaTeX without mangling * or <", () => {
  const md = "Given $1 < e < \\lambda(n)$ and $a * b$,\n\n$$\nx \\equiv a * b \\pmod{n}\n$$";
  const html = renderMarkdown(md);
  assert.match(html, /\$1 &lt; e &lt; \\lambda\(n\)\$/);
  assert.match(html, /\$a \* b\$/);
  assert.match(html, /<div class="math-block">\$\$x \\equiv a \* b \\pmod\{n\}\$\$<\/div>/);
  assert.doesNotMatch(html, /<em>/);
});

test("buildSite renders Recursive TOC DAG, multi-parent reuse, and backlinks", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "wiki-blog-test-"));
  const out = path.join(tmp, "dist");

  fs.mkdirSync(path.join(tmp, "wiki", "tocs"), { recursive: true });
  fs.mkdirSync(path.join(tmp, "wiki", "notes"), { recursive: true });
  fs.mkdirSync(path.join(tmp, "wiki", "templates"), { recursive: true });

  fs.writeFileSync(
    path.join(tmp, "wiki", "index.md"),
    `# JudasArXiv\n\n- [[cryptography]]\n- [[number-theory]]\n`
  );
  fs.writeFileSync(path.join(tmp, "wiki", "log.md"), `# Log\nShould not be published.`);
  fs.writeFileSync(path.join(tmp, "wiki", "templates", "note.md"), `# Template`);

  fs.writeFileSync(
    path.join(tmp, "wiki", "tocs", "cryptography.md"),
    `---\ntitle: "Cryptography"\ntype: toc\nupdated: 2026-12-04\n---\n# Cryptography\n\n- [[asymmetric-cryptography]]\n`
  );
  fs.writeFileSync(
    path.join(tmp, "wiki", "tocs", "asymmetric-cryptography.md"),
    `---\ntitle: "Asymmetric Cryptography"\ntype: toc\nupdated: 2026-12-04\n---\n# Asymmetric Cryptography\n\n- [[rsa]]\n- [[eulers-totient-function]]\n`
  );
  fs.writeFileSync(
    path.join(tmp, "wiki", "tocs", "number-theory.md"),
    `---\ntitle: "Number Theory"\ntype: toc\nupdated: 2026-12-04\n---\n# Number Theory\n\n- [[eulers-totient-function]]\n`
  );
  fs.writeFileSync(
    path.join(tmp, "wiki", "notes", "rsa.md"),
    `---\ntitle: "RSA"\ntype: note\nupdated: 2026-12-04\nsources: []\n---\n# RSA\n\n## Math\nUses [[eulers-totient-function]].\n## Security\nFactoring.\n`
  );
  fs.writeFileSync(
    path.join(tmp, "wiki", "notes", "eulers-totient-function.md"),
    `---\ntitle: "Euler's Totient Function"\ntype: note\nupdated: 2026-12-04\nsources: []\n---\n# Euler's Totient Function\n\nCounts coprimes.\n`
  );

  const res = buildSite({ rootDir: tmp, outDir: out });
  assert.equal(res.tocCount, 3);
  assert.equal(res.noteCount, 2);

  // Home page links to top-level TOCs without a Recent Notes section
  const homeHtml = fs.readFileSync(path.join(out, "index.html"), "utf8");
  assert.match(homeHtml, /href="\/tocs\/cryptography\/"/);
  assert.match(homeHtml, /href="\/tocs\/number-theory\/"/);
  assert.doesNotMatch(homeHtml, /Recent Notes/);

  // log.md and templates/ are never rendered publicly
  assert.equal(fs.existsSync(path.join(out, "log", "index.html")), false);
  assert.equal(fs.existsSync(path.join(out, "templates", "index.html")), false);

  // Both parent TOCs link to the reused leaf note
  const asymHtml = fs.readFileSync(
    path.join(out, "tocs", "asymmetric-cryptography", "index.html"),
    "utf8"
  );
  const ntHtml = fs.readFileSync(
    path.join(out, "tocs", "number-theory", "index.html"),
    "utf8"
  );
  assert.match(asymHtml, /href="\/notes\/eulers-totient-function\/"/);
  assert.match(ntHtml, /href="\/notes\/eulers-totient-function\/"/);

  // TOC and Note pages show breadcrumbs without verbose metadata chrome
  const rsaHtml = fs.readFileSync(path.join(out, "notes", "rsa", "index.html"), "utf8");
  assert.match(rsaHtml, /<h1>RSA<\/h1>/);
  assert.match(rsaHtml, /Uses <a[^>]*href="\/notes\/eulers-totient-function\/"/);
  assert.match(
    rsaHtml,
    /<nav class="breadcrumbs" aria-label="Breadcrumb">.*href="\/">Index<\/a>.*href="\/tocs\/cryptography\/">Cryptography<\/a>.*href="\/tocs\/asymmetric-cryptography\/">Asymmetric Cryptography<\/a>.*<span class="breadcrumb-current" aria-current="page">RSA<\/span>/
  );
  assert.doesNotMatch(rsaHtml, /breadcrumb-toggle/);

  // Reused leaf note with two parent paths renders a clickable '>' dropdown for alternatives
  const totientHtml = fs.readFileSync(
    path.join(out, "notes", "eulers-totient-function", "index.html"),
    "utf8"
  );
  assert.match(
    totientHtml,
    /<button type="button" class="breadcrumb-toggle"[^>]*>&gt;<\/button><a class="breadcrumb-link" href="\/tocs\/number-theory\/">Number Theory<\/a><ul class="breadcrumb-dropdown" hidden><li><a href="\/tocs\/cryptography\/">Cryptography<\/a><\/li><\/ul>/
  );

  for (const pageHtml of [asymHtml, rsaHtml, totientHtml]) {
    assert.doesNotMatch(pageHtml, /parent-tocs/);
    assert.doesNotMatch(pageHtml, /Referenced By/);
    assert.doesNotMatch(pageHtml, /On this page/);
    assert.doesNotMatch(pageHtml, /badge-(?:toc|note)/);
    assert.doesNotMatch(pageHtml, /Updated 2026-12-04/);
  }

  // Search index covers both TOCs and Notes
  const searchJson = JSON.parse(fs.readFileSync(path.join(out, "search-index.json"), "utf8"));
  assert.equal(searchJson.length, 5);

  fs.rmSync(tmp, { recursive: true, force: true });
});

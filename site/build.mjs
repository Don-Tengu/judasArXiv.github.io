import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  escapeHtml,
  extractWikilinkTargets,
  parseFrontmatter,
  renderMarkdownDocument,
  stripEmptyTocSections,
  stripLeadingH1,
} from "./src/markdown.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_ROOT = path.resolve(__dirname, "..");

const SITE_CONFIG = {
  title: "JudasArXiv",
  description: "LLM-compiled Recursive TOC knowledge base and blog",
};

function listMarkdownFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => path.join(dir, entry.name))
    .sort();
}

function writePage(outDir, relUrlPath, html) {
  const target = relUrlPath
    ? path.join(outDir, relUrlPath, "index.html")
    : path.join(outDir, "index.html");
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html, "utf8");
}

function renderLayout({ title, activeNav = "", bodyHtml }) {
  const navLink = (href, label, key) =>
    `<a href="${href}"${activeNav === key ? ' class="active"' : ""}>${label}</a>`;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)} — ${escapeHtml(SITE_CONFIG.title)}</title>
  <link rel="stylesheet" href="/styles.css" />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" crossorigin="anonymous" />
  <link rel="alternate" type="application/rss+xml" title="${escapeHtml(SITE_CONFIG.title)}" href="/rss.xml" />
</head>
<body>
  <div class="container">
    <header class="site-header">
      <a class="brand" href="/">${escapeHtml(SITE_CONFIG.title)}</a>
      <nav>
        ${navLink("/", "Index", "index")}
        ${navLink("/notes/", "Notes", "notes")}
        <button id="open-search-btn" class="nav-search-btn" type="button">Search <span class="kbd">⌘K</span></button>
      </nav>
    </header>
    <main>${bodyHtml}</main>
  </div>
  <dialog id="search-dialog" class="search-dialog" aria-label="Search wiki">
    <input id="search-modal-input" class="search-input" type="search" placeholder="Search TOCs and notes..." />
    <ul id="search-modal-results" class="search-results"></ul>
  </dialog>
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js" crossorigin="anonymous"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js" crossorigin="anonymous"></script>
  <script src="/app.js" defer></script>
</body>
</html>`;
}

function buildHierarchyResolver(rootBody, tocs, pageMap) {
  const parentsMap = new Map();
  const addParent = (childSlug, parentSlug) => {
    if (!pageMap.has(childSlug) || childSlug === parentSlug) return;
    if (!parentsMap.has(childSlug)) parentsMap.set(childSlug, []);
    const list = parentsMap.get(childSlug);
    if (!list.includes(parentSlug)) list.push(parentSlug);
  };

  for (const targetSlug of extractWikilinkTargets(rootBody)) {
    addParent(targetSlug, "__root__");
  }
  for (const toc of tocs) {
    for (const targetSlug of extractWikilinkTargets(toc.body)) {
      addParent(targetSlug, toc.slug);
    }
  }

  const nodeTitle = (slug) => (slug === "__root__" ? "Index" : pageMap.get(slug)?.title ?? slug);

  return (targetSlug) => {
    const paths = [];
    const seenOnPath = new Set([targetSlug]);

    function dfs(curr, trail) {
      if (paths.length >= 64) return;
      if (curr === "__root__") {
        paths.push([...trail].reverse());
        return;
      }
      for (const parent of parentsMap.get(curr) ?? []) {
        if (seenOnPath.has(parent)) continue;
        seenOnPath.add(parent);
        trail.push(parent);
        dfs(parent, trail);
        trail.pop();
        seenOnPath.delete(parent);
      }
    }

    dfs(targetSlug, [targetSlug]);
    paths.sort((a, b) => {
      if (a.length !== b.length) return a.length - b.length;
      for (let i = 0; i < a.length; i++) {
        const cmp = nodeTitle(a[i]).localeCompare(nodeTitle(b[i]));
        if (cmp !== 0) return cmp;
      }
      return 0;
    });
    return paths;
  };
}

function renderBreadcrumbs(targetSlug, paths, pageMap) {
  const nodeMeta = (slug) =>
    slug === "__root__"
      ? { title: "Index", url: "/" }
      : { title: pageMap.get(slug)?.title ?? slug, url: pageMap.get(slug)?.url ?? "/" };

  const activePath = paths[0] ?? [targetSlug];
  const firstMeta = nodeMeta(activePath[0]);
  const parts = [
    activePath.length === 1
      ? `<span class="breadcrumb-current" aria-current="page">${escapeHtml(firstMeta.title)}</span>`
      : `<a class="breadcrumb-link" href="${escapeHtml(firstMeta.url)}">${escapeHtml(firstMeta.title)}</a>`,
  ];

  for (let i = 1; i < activePath.length; i++) {
    const nextSlug = activePath[i];
    const nextMeta = nodeMeta(nextSlug);
    const isLast = i === activePath.length - 1;
    const nextHtml = isLast
      ? `<span class="breadcrumb-current" aria-current="page">${escapeHtml(nextMeta.title)}</span>`
      : `<a class="breadcrumb-link" href="${escapeHtml(nextMeta.url)}">${escapeHtml(nextMeta.title)}</a>`;

    const altSlugs = [];
    for (const p of paths) {
      if (p.length <= i) continue;
      let prefixMatches = true;
      for (let j = 0; j < i; j++) {
        if (p[j] !== activePath[j]) {
          prefixMatches = false;
          break;
        }
      }
      if (prefixMatches && p[i] !== nextSlug && !altSlugs.includes(p[i])) {
        altSlugs.push(p[i]);
      }
    }

    if (altSlugs.length === 0) {
      parts.push(
        `<span class="breadcrumb-step"><span class="breadcrumb-sep" aria-hidden="true">&gt;</span>${nextHtml}</span>`
      );
    } else {
      const dropdownItems = altSlugs
        .map((slug) => {
          const m = nodeMeta(slug);
          return `<li><a href="${escapeHtml(m.url)}">${escapeHtml(m.title)}</a></li>`;
        })
        .join("");
      parts.push(
        `<span class="breadcrumb-step has-alternatives"><button type="button" class="breadcrumb-toggle" aria-expanded="false" aria-label="Show alternative paths">&gt;</button>${nextHtml}<ul class="breadcrumb-dropdown" hidden>${dropdownItems}</ul></span>`
      );
    }
  }

  return `<nav class="breadcrumbs" aria-label="Breadcrumb">${parts.join("")}</nav>`;
}

function summarizeBody(body) {
  const plain = stripLeadingH1(body)
    .replace(/```[\s\S]*?```/g, "")
    .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, t, a) => a ?? t)
    .replace(/[#>*`_\-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return plain.slice(0, 160);
}

/**
 * Build the static website directly from wiki/index.md, wiki/tocs/*.md, and wiki/notes/*.md.
 * @param {{ rootDir?: string, outDir?: string }} [options]
 */
export function buildSite(options = {}) {
  const rootDir = options.rootDir ?? DEFAULT_ROOT;
  const wikiDir = path.join(rootDir, "wiki");
  const outDir = options.outDir ?? path.join(__dirname, "dist");

  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });
  fs.copyFileSync(path.join(__dirname, "src", "styles.css"), path.join(outDir, "styles.css"));
  fs.copyFileSync(path.join(__dirname, "src", "app.js"), path.join(outDir, "app.js"));

  const tocs = [];
  const notes = [];
  const pageMap = new Map();

  for (const [kind, dir, urlPrefix, collection] of [
    ["toc", path.join(wikiDir, "tocs"), "/tocs/", tocs],
    ["note", path.join(wikiDir, "notes"), "/notes/", notes],
  ]) {
    for (const file of listMarkdownFiles(dir)) {
      const slug = path.basename(file, ".md");
      const { data, body } = parseFrontmatter(fs.readFileSync(file, "utf8"));
      const entry = {
        slug,
        kind,
        title: data.title ?? slug,
        updated: data.updated ?? "",
        url: `${urlPrefix}${slug}/`,
        body,
        excerpt: summarizeBody(body),
      };
      collection.push(entry);
      pageMap.set(slug, { title: entry.title, url: entry.url, kind });
    }
  }

  notes.sort(
    (a, b) => String(b.updated).localeCompare(String(a.updated)) || a.title.localeCompare(b.title)
  );

  // Read wiki/index.md (Root TOC)
  const indexPath = path.join(wikiDir, "index.md");
  const rootBody = fs.existsSync(indexPath)
    ? parseFrontmatter(fs.readFileSync(indexPath, "utf8")).body
    : `# ${SITE_CONFIG.title}\n`;

  // Render Root Index (/)
  const { html: rootHtml } = renderMarkdownDocument(stripLeadingH1(rootBody), pageMap);
  writePage(
    outDir,
    "",
    renderLayout({
      title: "Index",
      activeNav: "index",
      bodyHtml: rootHtml,
    })
  );

  const getHierarchyPaths = buildHierarchyResolver(rootBody, tocs, pageMap);

  // Render TOC pages (/tocs/<slug>/) and Note pages (/notes/<slug>/)
  for (const [collection, dirPrefix, activeNav] of [
    [tocs, "tocs", "index"],
    [notes, "notes", "notes"],
  ]) {
    for (const page of collection) {
      const bodySource =
        page.kind === "toc"
          ? stripEmptyTocSections(stripLeadingH1(page.body))
          : stripLeadingH1(page.body);
      const { html } = renderMarkdownDocument(bodySource, pageMap);
      const breadcrumbsHtml = renderBreadcrumbs(page.slug, getHierarchyPaths(page.slug), pageMap);
      const bodyHtml = `<article>
        ${breadcrumbsHtml}
        <h1>${escapeHtml(page.title)}</h1>
        ${html}
      </article>`;

      writePage(
        outDir,
        `${dirPrefix}/${page.slug}`,
        renderLayout({ title: page.title, activeNav, bodyHtml })
      );
    }
  }

  // Render /notes/ archive
  const notesListHtml = notes.length
    ? notes
        .map(
          (n) =>
            `<li><a class="note-title" href="${n.url}">${escapeHtml(n.title)}</a><div class="meta">${escapeHtml(n.updated)}</div></li>`
        )
        .join("")
    : `<li class="meta">No notes yet.</li>`;
  writePage(
    outDir,
    "notes",
    renderLayout({
      title: "Notes",
      activeNav: "notes",
      bodyHtml: `<ul class="note-list">${notesListHtml}</ul>`,
    })
  );

  // Render /search/ & search-index.json
  writePage(
    outDir,
    "search",
    renderLayout({
      title: "Search",
      bodyHtml: `<h1>Search</h1>
        <input id="search-page-input" class="search-input" type="search" placeholder="Type to search TOCs and notes..." autofocus />
        <ul id="search-page-results" class="search-results"></ul>`,
    })
  );

  const searchIndex = [...tocs, ...notes].map((p) => ({
    title: p.title,
    kind: p.kind,
    updated: p.updated,
    excerpt: p.excerpt,
    url: p.url,
  }));
  fs.writeFileSync(path.join(outDir, "search-index.json"), JSON.stringify(searchIndex), "utf8");

  // Render RSS feed (leaf notes)
  const rssItems = notes
    .map(
      (n) => `<item>
      <title>${escapeHtml(n.title)}</title>
      <link>${n.url}</link>
      <guid>${n.url}</guid>
      <pubDate>${escapeHtml(n.updated)}</pubDate>
      <description>${escapeHtml(n.excerpt)}</description>
    </item>`
    )
    .join("\n");
  fs.writeFileSync(
    path.join(outDir, "rss.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeHtml(SITE_CONFIG.title)}</title>
    <link>/</link>
    <description>${escapeHtml(SITE_CONFIG.description)}</description>
    ${rssItems}
  </channel>
</rss>`,
    "utf8"
  );

  return { tocCount: tocs.length, noteCount: notes.length, outDir };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const result = buildSite();
  console.log(
    `Built ${result.tocCount} TOC(s) and ${result.noteCount} note(s) -> ${result.outDir}`
  );
}

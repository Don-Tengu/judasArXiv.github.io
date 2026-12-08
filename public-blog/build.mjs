import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SITE_CONFIG } from "./site.config.mjs";
import {
  escapeHtml,
  estimateReadingTime,
  parseFrontmatter,
  renderMarkdownDocument,
  stripLeadingH1,
  summarizeMarkdown,
} from "./src/markdown.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_BLOG_DIR = __dirname;

function listMarkdownFilesRecursive(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name.startsWith("_")) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...listMarkdownFilesRecursive(full));
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      results.push(full);
    }
  }
  return results.sort();
}

function copyDirRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function normalizeBasePath(rawBasePath) {
  const trimmed = String(rawBasePath ?? "")
    .trim()
    .replace(/^\/+|\/+$/g, "");
  return trimmed ? `/${trimmed}` : "";
}

function withBase(relPath, basePath = "") {
  const clean = String(relPath || "/").startsWith("/") ? String(relPath || "/") : `/${relPath}`;
  return `${basePath}${clean}`;
}

function writePage(outDir, relUrlPath, html) {
  const clean = relUrlPath.replace(/^\/+|\/+$/g, "");
  const target = clean
    ? path.join(outDir, clean, "index.html")
    : path.join(outDir, "index.html");
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html, "utf8");
}

function normalizeLang(rawLang) {
  if (!rawLang) return null;
  const low = String(rawLang).trim().toLowerCase();
  if (["zh", "zh-hant", "zh_hant", "zh-tw", "zh_tw", "cht"].includes(low)) {
    return "zh-Hant";
  }
  if (["en", "en-us", "en-gb", "english"].includes(low)) {
    return "en";
  }
  return null;
}

function detectLanguageFromText(text) {
  const cjkCount = (text.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g) || []).length;
  return cjkCount >= 12 ? "zh-Hant" : "en";
}

function parseFilenameMeta(filePath, postsDir) {
  const rel = path.relative(postsDir, filePath).replace(/\\/g, "/");
  const base = path.basename(rel, ".md");
  const suffixMatch = base.match(/^(.*)\.(zh-Hant|zh-hant|zh-TW|zh-tw|zh|en)$/i);
  if (suffixMatch) {
    return {
      stemSlug: suffixMatch[1],
      fileLang: normalizeLang(suffixMatch[2]),
    };
  }
  return { stemSlug: base, fileLang: null };
}

function formatDisplayDate(isoDate) {
  const m = String(isoDate || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return String(isoDate || "");
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  return `${months[Number(m[2]) - 1] || m[2]} ${Number(m[3])}, ${m[1]}`;
}

function hueOfTopic(name) {
  const custom = SITE_CONFIG.topicMeta?.[name]?.hue;
  if (typeof custom === "number") return custom;
  let h = 5381;
  for (const ch of String(name)) {
    h = ((h * 33) ^ ch.charCodeAt(0)) >>> 0;
  }
  return Math.floor((h * 137.508) % 360);
}

function safeJsonScript(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

function renderLayout({ title, description, bodyHtml, isHome = false, bodyClass = "", basePath = "" }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description || SITE_CONFIG.description)}" />
<meta name="base-path" content="${escapeHtml(basePath)}" />
<script>try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t;}catch(e){}</script>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800&family=Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400&family=Noto+Sans+TC:wght@400;500;700&family=Noto+Serif+TC:wght@400;500&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="${escapeHtml(withBase("/styles.css", basePath))}" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" crossorigin="anonymous" />
<link rel="alternate" type="application/rss+xml" title="${escapeHtml(SITE_CONFIG.title)}" href="${escapeHtml(withBase("/rss.xml", basePath))}" />
</head>
<body class="${escapeHtml(bodyClass || (isHome ? "page-home" : "page-article"))}">
${bodyHtml}

<dialog id="search-dialog" class="search-dialog" aria-label="Search posts">
  <div class="search-head">
    <input id="search-modal-input" class="search-input" type="search" placeholder="${escapeHtml(SITE_CONFIG.ui.searchPlaceholder)}" autocomplete="off" />
    <button id="close-search-btn" class="search-esc" type="button">Esc</button>
  </div>
  <ul id="search-modal-results" class="search-results" data-empty-msg="${escapeHtml(SITE_CONFIG.ui.searchEmpty)}"></ul>
</dialog>

<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js" crossorigin="anonymous"></script>
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js" crossorigin="anonymous"></script>
<script src="${escapeHtml(withBase("/app.js", basePath))}" defer></script>
</body>
</html>`;
}

function buildTopicsList(groups) {
  const map = new Map();
  for (const name of Object.keys(SITE_CONFIG.topicMeta ?? {})) {
    map.set(name, {
      name,
      hue: hueOfTopic(name),
      posts: [],
      last: "",
    });
  }
  for (const g of groups) {
    const p = g.primary;
    const topics = p.tags.length ? p.tags : ["Notes"];
    for (const name of topics) {
      if (!map.has(name)) {
        map.set(name, {
          name,
          hue: hueOfTopic(name),
          posts: [],
          last: "",
        });
      }
      map.get(name).posts.push({
        date: p.date,
        displayDate: formatDisplayDate(p.date),
        order: p.order,
        title: p.title,
        summary: p.summary,
        topics,
        readingMinutes: p.readingMinutes,
        url: p.url,
        enUrl: g.en?.url ?? null,
        zhUrl: g.zhHant?.url ?? null,
      });
    }
  }

  const list = [...map.values()];
  for (const t of list) {
    t.posts.sort((a, b) => {
      if (a.order !== null && b.order !== null) return a.order - b.order;
      if (a.order !== null) return -1;
      if (b.order !== null) return 1;
      return b.date.localeCompare(a.date);
    });
    t.last = t.posts.reduce((max, p) => (p.date > max ? p.date : max), "");
  }
  return list.sort((a, b) => {
    if (Boolean(b.last) !== Boolean(a.last)) return b.last ? 1 : -1;
    return b.last.localeCompare(a.last) || a.name.localeCompare(b.name);
  });
}

const THEME_TOGGLE_HTML = `<button class="theme-toggle" id="theme" type="button" aria-label="Switch light or dark theme">
  <span class="theme-opt theme-light" aria-hidden="true">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
  </span>
  <span class="theme-opt theme-dark" aria-hidden="true">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
  </span>
</button>`;

function buildHomePage(groups, basePath = "") {
  const topics = buildTopicsList(groups);

  const bodyHtml = `<div class="top">
  <a class="name" href="${escapeHtml(withBase("/", basePath))}" id="site">${escapeHtml(SITE_CONFIG.brand)}</a>
  <div class="r">
    <button class="pill close-btn" id="close" type="button" aria-label="${escapeHtml(SITE_CONFIG.ui.closePanel)}">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
    </button>
    ${THEME_TOGGLE_HTML}
  </div>
</div>
<main class="stage" id="stage" role="button" tabindex="0"></main>
<section class="panel" id="panel" aria-label="Posts"></section>
<footer class="bar" id="bar">
  <button class="arrow" id="prev" type="button" aria-label="${escapeHtml(SITE_CONFIG.ui.prevTopic)}">←</button>
  <div class="mid">
    <div class="ticks" id="ticks"></div>
    <p id="meta"></p>
  </div>
  <button class="arrow" id="next" type="button" aria-label="${escapeHtml(SITE_CONFIG.ui.nextTopic)}">→</button>
</footer>
<script id="blog-data" type="application/json">${safeJsonScript({
    siteName: SITE_CONFIG.brand,
    emptyNote: SITE_CONFIG.ui.emptyNote,
    topics,
  })}</script>`;

  return renderLayout({
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    bodyHtml,
    isHome: true,
    bodyClass: topics.length ? "page-home" : "page-home empty",
    basePath,
  });
}

function buildPostPage(post, group, orderedGroups, groupIndex, basePath = "") {
  const hasBoth = Boolean(group.en && group.zhHant);
  const langSwitcherHtml = hasBoth
    ? `<div class="lang-switch" role="navigation" aria-label="Article language">
        <a class="lang-option${post.lang === "en" ? " active" : ""}" href="${escapeHtml(group.en.url)}"${post.lang === "en" ? ' aria-current="true"' : ""}>${escapeHtml(SITE_CONFIG.ui.langEnglish)}</a>
        <a class="lang-option${post.lang === "zh-Hant" ? " active" : ""}" href="${escapeHtml(group.zhHant.url)}"${post.lang === "zh-Hant" ? ' aria-current="true"' : ""}>${escapeHtml(SITE_CONFIG.ui.langZhHant)}</a>
      </div>`
    : "";

  const primaryTopic = post.tags[0] || "";
  const backUrl = primaryTopic
    ? withBase(`/?topic=${encodeURIComponent(primaryTopic)}#open`, basePath)
    : withBase("/", basePath);

  const tagsHtml = post.tags
    .map(
      (t) =>
        `<a class="topic-pill" href="${escapeHtml(withBase(`/?topic=${encodeURIComponent(t)}#open`, basePath))}">${escapeHtml(t)}</a>`
    )
    .join("");

  const prevGroup = groupIndex - 1 >= 0 ? orderedGroups[groupIndex - 1] : null;
  const nextGroup = groupIndex + 1 < orderedGroups.length ? orderedGroups[groupIndex + 1] : null;
  const prevTarget = prevGroup ? prevGroup[post.lang] ?? prevGroup.primary : null;
  const nextTarget = nextGroup ? nextGroup[post.lang] ?? nextGroup.primary : null;

  const pagerHtml =
    prevTarget || nextTarget
      ? `<nav class="post-pager" aria-label="Post navigation">
          ${
            prevTarget
              ? `<a class="pager-link pager-prev" href="${escapeHtml(prevTarget.url)}">
                  <span class="pager-dir">← ${escapeHtml(SITE_CONFIG.ui.previous)}</span>
                  <span class="pager-title">${escapeHtml(prevTarget.title)}</span>
                </a>`
              : "<div></div>"
          }
          ${
            nextTarget
              ? `<a class="pager-link pager-next" href="${escapeHtml(nextTarget.url)}">
                  <span class="pager-dir">${escapeHtml(SITE_CONFIG.ui.next)} →</span>
                  <span class="pager-title">${escapeHtml(nextTarget.title)}</span>
                </a>`
              : "<div></div>"
          }
        </nav>`
      : "";

  const bodyHtml = `<div class="top article-top">
  <a class="name" href="${escapeHtml(withBase("/", basePath))}">${escapeHtml(SITE_CONFIG.brand)}</a>
  <div class="r">
    <a class="pill link-pill" href="${escapeHtml(backUrl)}" aria-label="${escapeHtml(SITE_CONFIG.ui.backToPosts)}">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
    </a>
    ${langSwitcherHtml}
    ${THEME_TOGGLE_HTML}
  </div>
</div>

<main class="article-wrap">
  <article class="article-body">
    <header class="article-header">
      <div class="article-meta">
        <time datetime="${escapeHtml(post.date)}">${escapeHtml(formatDisplayDate(post.date))}</time>
        <span>·</span>
        <span>${post.readingMinutes} ${escapeHtml(SITE_CONFIG.ui.minRead)}</span>
        ${post.series ? `<span>·</span><span>${escapeHtml(post.series)}</span>` : ""}
      </div>
      <h1 class="article-title" lang="${escapeHtml(post.lang)}">${escapeHtml(post.title)}</h1>
      ${post.subtitle ? `<p class="article-lede" lang="${escapeHtml(post.lang)}">${escapeHtml(post.subtitle)}</p>` : ""}
      ${tagsHtml ? `<div class="article-tags">${tagsHtml}</div>` : ""}
    </header>

    <div class="prose" lang="${escapeHtml(post.lang)}">
      ${post.html}
    </div>

    ${pagerHtml}
  </article>
</main>`;

  return renderLayout({
    title: `${post.title} — ${SITE_CONFIG.brand}`,
    description: post.summary,
    bodyHtml,
    isHome: false,
    bodyClass: "page-article",
    basePath,
  });
}

function buildRss(groups, basePath = "") {
  const items = groups
    .map((g) => {
      const p = g.primary;
      return `<item>
      <title>${escapeHtml(p.title)}</title>
      <link>${escapeHtml(p.url)}</link>
      <guid>${escapeHtml(p.slug)}</guid>
      <pubDate>${escapeHtml(p.date)}</pubDate>
      <description>${escapeHtml(p.summary)}</description>
    </item>`;
    })
    .join("\n    ");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${escapeHtml(SITE_CONFIG.title)}</title>
    <link>${escapeHtml(withBase("/", basePath))}</link>
    <description>${escapeHtml(SITE_CONFIG.description)}</description>
    ${items}
  </channel>
</rss>`;
}

/**
 * Build the public blog matching the kinetic prototype.html architecture with neutral editorial colors.
 * @param {{ blogDir?: string, outDir?: string, includeDrafts?: boolean, basePath?: string }} [options]
 */
export function buildPublicBlog(options = {}) {
  const blogDir = options.blogDir ?? DEFAULT_BLOG_DIR;
  const postsDir = path.join(blogDir, "posts");
  const outDir = options.outDir ?? path.join(blogDir, "dist");
  const includeDrafts = Boolean(options.includeDrafts);
  const basePath = normalizeBasePath(options.basePath ?? process.env.BASE_PATH ?? "");

  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });
  fs.copyFileSync(path.join(blogDir, "src", "styles.css"), path.join(outDir, "styles.css"));
  fs.copyFileSync(path.join(blogDir, "src", "app.js"), path.join(outDir, "app.js"));
  copyDirRecursive(path.join(blogDir, "assets"), path.join(outDir, "assets"));

  const rawPosts = [];
  for (const file of listMarkdownFilesRecursive(postsDir)) {
    const raw = fs.readFileSync(file, "utf8");
    const { data, body } = parseFrontmatter(raw);
    if (data.draft === true && !includeDrafts) continue;

    const { stemSlug, fileLang } = parseFilenameMeta(file, postsDir);
    const slug = String(data.slug || stemSlug).trim();
    const lang =
      normalizeLang(data.lang) ?? fileLang ?? detectLanguageFromText(`${data.title ?? ""}\n${body}`);
    const translationKey = String(data.translationKey || data.id || slug).trim();

    const cleanBody = stripLeadingH1(body);
    const { html } = renderMarkdownDocument(cleanBody, {
      copyLabel: SITE_CONFIG.ui.copyCode,
    });

    rawPosts.push({
      slug,
      translationKey,
      lang,
      title: String(data.title || slug),
      subtitle: data.subtitle ? String(data.subtitle) : "",
      date: String(data.date || data.updated || "2026-12-07"),
      order: data.order !== undefined && data.order !== "" ? Number(data.order) : null,
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      series: data.series ? String(data.series) : "",
      summary: data.summary ? String(data.summary) : summarizeMarkdown(cleanBody),
      readingMinutes: estimateReadingTime(cleanBody),
      html,
      url: "",
      relOut: "",
    });
  }

  const groupMap = new Map();
  for (const post of rawPosts) {
    if (!groupMap.has(post.translationKey)) {
      groupMap.set(post.translationKey, {
        key: post.translationKey,
        en: null,
        zhHant: null,
        primary: null,
      });
    }
    const g = groupMap.get(post.translationKey);
    if (post.lang === "en") g.en = post;
    else g.zhHant = post;
  }

  const groups = [];
  for (const g of groupMap.values()) {
    g.primary = g.en ?? g.zhHant;
    if (g.en && g.zhHant) {
      g.en.url = withBase(`/posts/${g.en.slug}/`, basePath);
      g.en.relOut = `posts/${g.en.slug}`;
      g.zhHant.url = withBase(`/posts/${g.en.slug}/zh/`, basePath);
      g.zhHant.relOut = `posts/${g.en.slug}/zh`;
    } else if (g.en) {
      g.en.url = withBase(`/posts/${g.en.slug}/`, basePath);
      g.en.relOut = `posts/${g.en.slug}`;
    } else if (g.zhHant) {
      g.zhHant.url = withBase(`/posts/${g.zhHant.slug}/`, basePath);
      g.zhHant.relOut = `posts/${g.zhHant.slug}`;
    }
    groups.push(g);
  }

  groups.sort((a, b) => {
    if (a.primary.order !== null && b.primary.order !== null) {
      return a.primary.order - b.primary.order;
    }
    if (a.primary.order !== null) return -1;
    if (b.primary.order !== null) return 1;
    return (
      b.primary.date.localeCompare(a.primary.date) ||
      a.primary.title.localeCompare(b.primary.title)
    );
  });

  writePage(outDir, "", buildHomePage(groups, basePath));

  groups.forEach((group, idx) => {
    for (const post of [group.en, group.zhHant].filter(Boolean)) {
      writePage(outDir, post.relOut, buildPostPage(post, group, groups, idx, basePath));
    }
  });

  fs.writeFileSync(path.join(outDir, ".nojekyll"), "", "utf8");
  fs.writeFileSync(path.join(outDir, "rss.xml"), buildRss(groups, basePath), "utf8");

  const searchIndex = rawPosts
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((p) => ({
      title: p.title,
      summary: p.summary,
      tags: p.tags,
      lang: p.lang,
      date: formatDisplayDate(p.date),
      url: p.url,
    }));
  fs.writeFileSync(path.join(outDir, "search-index.json"), JSON.stringify(searchIndex), "utf8");

  const zhCount = rawPosts.filter((p) => p.lang === "zh-Hant").length;
  const enCount = rawPosts.filter((p) => p.lang === "en").length;

  return {
    essayCount: groups.length,
    totalPosts: rawPosts.length,
    zhCount,
    enCount,
    outDir,
  };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  let cliBasePath;
  const args = process.argv.slice(2);
  for (let idx = 0; idx < args.length; idx++) {
    if (args[idx] === "--base-path" && idx + 1 < args.length) {
      cliBasePath = args[idx + 1];
      break;
    }
    if (args[idx].startsWith("--base-path=")) {
      cliBasePath = args[idx].slice("--base-path=".length);
      break;
    }
  }
  const result = buildPublicBlog({ basePath: cliBasePath });
  console.log(
    `Built public blog: ${result.essayCount} post(s) (${result.enCount} en + ${result.zhCount} zh-Hant) -> ${result.outDir}`
  );
}

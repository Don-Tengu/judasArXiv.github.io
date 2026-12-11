import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { buildPublicBlog } from "../build.mjs";
import {
  estimateReadingTime,
  parseFrontmatter,
  renderMarkdownDocument,
  slugifyHeading,
} from "../src/markdown.mjs";

test("parseFrontmatter parses strings, booleans, inline arrays, and bullet lists", () => {
  const { data, body } = parseFrontmatter(`---
title: "RSA Note"
featured: true
tags: [Cryptography, Number Theory]
sources:
  - wiki/notes/rsa-cryptosystem.md
---
# Heading
Body text.`);

  assert.equal(data.title, "RSA Note");
  assert.equal(data.featured, true);
  assert.deepEqual(data.tags, ["Cryptography", "Number Theory"]);
  assert.deepEqual(data.sources, ["wiki/notes/rsa-cryptosystem.md"]);
  assert.match(body, /Body text/);
});

test("slugifyHeading preserves Unicode CJK headings for TOC anchors", () => {
  assert.equal(slugifyHeading("一、起點：模運算與同餘"), "一起點模運算與同餘");
  assert.equal(slugifyHeading("1. Modulo Arithmetic"), "1-modulo-arithmetic");
});

test("renderMarkdown protects LaTeX, renders callouts, and highlights code blocks", () => {
  const md = `Given $1 < e < \\lambda(n)$ and $a * b$:

> [!THEOREM] Euler
> $a^{\\varphi(n)} \\equiv 1 \\pmod{n}$

\`\`\`python
def modinv(a: int) -> int:
    q = a // 2
    return q # ok
\`\`\``;

  const doc = renderMarkdownDocument(md);
  assert.match(doc.html, /\$1 &lt; e &lt; \\lambda\(n\)\$/);
  assert.match(doc.html, /\$a \* b\$/);
  assert.doesNotMatch(doc.html, /<em>/);
  assert.match(doc.html, /class="callout callout-theorem"/);
  assert.match(doc.html, /class="code-block"/);
  assert.match(doc.html, /tok-keyword/);
  assert.match(doc.html, /<span class="tok-comment"># ok<\/span>/);
  assert.doesNotMatch(doc.html, /<span class="tok-comment">\/\/ 2<\/span>/);
});

test("estimateReadingTime handles both CJK and English prose", () => {
  assert.equal(estimateReadingTime("Short text."), 1);
  assert.ok(estimateReadingTime("這是一段很長的繁體中文測試文字。".repeat(40)) >= 2);
});

test("buildPublicBlog builds English UI with EN / zh-Hant article switching", () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "public-blog-test-"));
  const blogDir = path.join(tmp, "public-blog");
  const postsDir = path.join(blogDir, "posts");
  const srcDir = path.join(blogDir, "src");
  const outDir = path.join(blogDir, "dist");

  fs.mkdirSync(postsDir, { recursive: true });
  fs.mkdirSync(srcDir, { recursive: true });
  const realSrcDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../src");
  fs.copyFileSync(path.join(realSrcDir, "styles.css"), path.join(srcDir, "styles.css"));
  fs.copyFileSync(path.join(realSrcDir, "app.js"), path.join(srcDir, "app.js"));

  fs.writeFileSync(
    path.join(postsDir, "hello.zh-Hant.md"),
    `---
title: "測試繁體中文"
date: "2026-12-07"
tags: [Math]
---
# 測試繁體中文

## 第一節
內容。`
  );
  fs.writeFileSync(
    path.join(postsDir, "hello.en.md"),
    `---
title: "Hello English"
date: "2026-12-07"
tags: [Math]
---
# Hello English

## Section One
Content.`
  );
  fs.writeFileSync(
    path.join(postsDir, "draft-post.en.md"),
    `---
title: "Hidden Draft"
draft: true
---
Secret`
  );

  const res = buildPublicBlog({ blogDir, repoRoot: tmp, outDir });
  assert.equal(res.essayCount, 1);
  assert.equal(res.enCount, 1);
  assert.equal(res.zhCount, 1);
  assert.equal(res.totalPosts, 2);

  const homeHtml = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
  assert.match(homeHtml, /id="stage"/);
  assert.match(homeHtml, /id="panel"/);
  assert.match(homeHtml, /id="ticks"/);
  assert.match(homeHtml, /id="prev"/);
  assert.match(homeHtml, /id="next"/);
  assert.match(homeHtml, /id="blog-data"/);
  assert.match(homeHtml, /class="theme-opt theme-light"/);
  assert.match(homeHtml, /class="theme-opt theme-dark"/);
  assert.match(homeHtml, /id="close"[^>]*aria-label="Close"/);
  assert.doesNotMatch(homeHtml, /Close ✕/);
  assert.doesNotMatch(homeHtml, /id="open-search-btn"/);
  assert.match(homeHtml, /"enUrl":"\/posts\/hello\/"/);
  assert.match(homeHtml, /"zhUrl":"\/posts\/hello\/zh\/"/);

  const enPostHtml = fs.readFileSync(path.join(outDir, "posts", "hello", "index.html"), "utf8");
  const zhPostHtml = fs.readFileSync(
    path.join(outDir, "posts", "hello", "zh", "index.html"),
    "utf8"
  );
  assert.match(enPostHtml, /href="\/posts\/hello\/zh\/"/);
  assert.match(zhPostHtml, /href="\/posts\/hello\/"/);
  assert.match(zhPostHtml, /class="top article-top"[\s\S]*class="lang-switch"/);
  assert.match(zhPostHtml, /class="pill link-pill"[^>]*aria-label="All topics"/);
  assert.doesNotMatch(zhPostHtml, /← All topics/);
  assert.equal(fs.existsSync(path.join(outDir, "posts", "draft-post", "index.html")), false);

  const searchIndex = JSON.parse(fs.readFileSync(path.join(outDir, "search-index.json"), "utf8"));
  assert.equal(searchIndex.length, 2);
  assert.ok(fs.existsSync(path.join(outDir, "rss.xml")));
});

test("buildPublicBlog builds the real public-blog workspace cleanly", () => {
  const tmpOut = fs.mkdtempSync(path.join(os.tmpdir(), "public-blog-real-"));
  const res = buildPublicBlog({ outDir: tmpOut });
  assert.equal(res.essayCount, 9);
  assert.equal(res.enCount, 9);
  assert.equal(res.zhCount, 9);
  const homeHtml = fs.readFileSync(path.join(tmpOut, "index.html"), "utf8");
  assert.match(homeHtml, /"name":"Cryptography"/);
  assert.match(homeHtml, /"name":"Blockchain"/);

  // Verify curriculum order 1 -> 9
  const dataMatch = homeHtml.match(/id="blog-data"[^>]*>([\s\S]*?)<\/script>/);
  assert.ok(dataMatch);
  const payload = JSON.parse(dataMatch[1]);
  const crypto = payload.topics.find((t) => t.name === "Cryptography");
  assert.deepEqual(
    crypto.posts.map((p) => p.order),
    [1, 2, 3, 4, 5, 6, 7, 8, 9]
  );

  // Verify Next pager on Post 01 points to Post 02
  const post1Html = fs.readFileSync(
    path.join(tmpOut, "posts", "modulo-operation", "index.html"),
    "utf8"
  );
  assert.match(post1Html, /href="\/posts\/euclidean-algorithm-and-bezout\/"/);
  assert.ok(fs.existsSync(path.join(tmpOut, "posts", "rsa-cryptosystem", "zh", "index.html")));
  assert.ok(fs.existsSync(path.join(tmpOut, ".nojekyll")));
});

test("buildPublicBlog supports subpath basePath for GitHub Pages project sites", () => {
  const tmpOut = fs.mkdtempSync(path.join(os.tmpdir(), "public-blog-basepath-"));
  buildPublicBlog({ outDir: tmpOut, basePath: "/blog/" });

  const homeHtml = fs.readFileSync(path.join(tmpOut, "index.html"), "utf8");
  assert.match(homeHtml, /<meta name="base-path" content="\/blog" \/>/);
  assert.match(homeHtml, /href="\/blog\/styles\.css"/);
  assert.match(homeHtml, /src="\/blog\/app\.js"/);
  assert.match(homeHtml, /href="\/blog\/rss\.xml"/);
  assert.match(homeHtml, /"url":"\/blog\/posts\/modulo-operation\/"/);

  const zhPostHtml = fs.readFileSync(
    path.join(tmpOut, "posts", "modulo-operation", "zh", "index.html"),
    "utf8"
  );
  assert.match(zhPostHtml, /href="\/blog\/posts\/modulo-operation\/"/);
  assert.match(zhPostHtml, /href="\/blog\/\?topic=Cryptography#open"/);

  const searchIndex = JSON.parse(fs.readFileSync(path.join(tmpOut, "search-index.json"), "utf8"));
  assert.ok(searchIndex.every((item) => item.url.startsWith("/blog/posts/")));
});

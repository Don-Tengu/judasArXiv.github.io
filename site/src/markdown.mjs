import path from "node:path";

/**
 * Parse YAML-style frontmatter from a Markdown document.
 * @param {string} raw
 * @returns {{ data: Record<string, any>, body: string }}
 */
export function parseFrontmatter(raw) {
  const normalized = raw.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) {
    return { data: {}, body: normalized };
  }
  const end = normalized.indexOf("\n---\n", 4);
  if (end === -1) {
    return { data: {}, body: normalized };
  }

  const yamlBlock = normalized.slice(4, end);
  const body = normalized.slice(end + 5);
  const data = {};
  let currentKey = null;

  for (const line of yamlBlock.split("\n")) {
    if (!line.trim() || line.trimStart().startsWith("#")) continue;

    if (line.startsWith("  - ") || line.startsWith("- ")) {
      if (currentKey && Array.isArray(data[currentKey])) {
        data[currentKey].push(stripQuotes(line.slice(line.indexOf("-") + 1).trim()));
      }
      continue;
    }

    const colonIdx = line.indexOf(":");
    if (colonIdx === -1) continue;

    const key = line.slice(0, colonIdx).trim();
    const val = line.slice(colonIdx + 1).trim();
    currentKey = key;

    if (val === "") {
      data[key] = [];
    } else if (val.startsWith("[") && val.endsWith("]")) {
      const inner = val.slice(1, -1).trim();
      data[key] = inner
        ? inner.split(",").map((item) => stripQuotes(item.trim())).filter(Boolean)
        : [];
    } else if (val === "true" || val === "false") {
      data[key] = val === "true";
    } else {
      data[key] = stripQuotes(val);
    }
  }

  return { data, body };
}

function stripQuotes(value) {
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }
  return value;
}

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function slugifyHeading(text) {
  return text
    .toLowerCase()
    .replace(/`[^`]*`/g, (m) => m.slice(1, -1))
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

/**
 * Extract unique outbound [[wikilink]] target slugs outside code blocks and HTML comments.
 * @param {string} markdown
 * @returns {string[]}
 */
export function extractWikilinkTargets(markdown) {
  const cleaned = markdown
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/`[^`\n]+`/g, "");
  const targets = new Set();
  for (const match of cleaned.matchAll(/\[\[([^\]\n]+)\]\]/g)) {
    const rawTarget = match[1].split("|")[0].split("#")[0].trim();
    if (rawTarget) {
      targets.add(path.basename(rawTarget, ".md"));
    }
  }
  return [...targets];
}

/**
 * Strip a leading `# Title` line when the page template renders its own `<h1>`.
 * @param {string} markdown
 * @returns {string}
 */
export function stripLeadingH1(markdown) {
  return markdown.replace(/^\s*#\s+[^\n]+\n*/, "");
}

/**
 * Omit empty `## Subtopics` / `## Notes` headings that have no items yet.
 * @param {string} markdown
 * @returns {string}
 */
export function stripEmptyTocSections(markdown) {
  const lines = markdown.replace(/\r\n/g, "\n").replace(/<!--[\s\S]*?-->/g, "").split("\n");
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    if (/^##\s+(?:Subtopics|Notes)\s*$/i.test(lines[i].trim())) {
      let j = i + 1;
      while (j < lines.length && !lines[j].trim()) j++;
      if (j >= lines.length || /^#{1,2}\s+/.test(lines[j].trim())) {
        continue;
      }
    }
    out.push(lines[i]);
  }
  return out.join("\n");
}

/**
 * Render Markdown to HTML with [[wikilink]] resolution and extracted h2/h3 headings.
 * @param {string} markdown
 * @param {Map<string, { title: string, url: string, kind: string }>} [pageMap]
 * @returns {{ html: string, headings: Array<{ level: number, id: string, text: string }> }}
 */
export function renderMarkdownDocument(markdown, pageMap = new Map()) {
  const lines = markdown.replace(/\r\n/g, "\n").replace(/<!--[\s\S]*?-->/g, "").split("\n");
  const out = [];
  const headings = [];
  const usedIds = new Map();
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.trimStart().startsWith("```")) {
      const lang = line.trim().slice(3).trim();
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trimStart().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++;
      const cls = lang ? ` class="language-${escapeHtml(lang)}"` : "";
      out.push(`<pre><code${cls}>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
      continue;
    }

    if (line.trimStart().startsWith("$$")) {
      const trimmed = line.trim();
      if (trimmed.length > 4 && trimmed.endsWith("$$")) {
        out.push(`<div class="math-block">${escapeHtml(trimmed)}</div>`);
        i++;
        continue;
      }
      const mathLines = [trimmed.slice(2)];
      i++;
      while (i < lines.length && !lines[i].trimEnd().endsWith("$$")) {
        mathLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) {
        mathLines.push(lines[i].replace(/\$\$\s*$/, ""));
        i++;
      }
      out.push(`<div class="math-block">$$${escapeHtml(mathLines.join("\n").trim())}$$</div>`);
      continue;
    }

    if (!line.trim()) {
      i++;
      continue;
    }

    if (/^---+$/.test(line.trim())) {
      out.push("<hr />");
      i++;
      continue;
    }

    const headingMatch = line.match(/^(#{1,6})\s+(.*)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const rawText = headingMatch[2].trim();
      const plainText = rawText.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, t, a) => a ?? t);
      let id = slugifyHeading(plainText) || "section";
      const count = usedIds.get(id) ?? 0;
      usedIds.set(id, count + 1);
      if (count > 0) id = `${id}-${count}`;

      if (level >= 2 && level <= 3) {
        headings.push({ level, id, text: plainText });
      }
      out.push(`<h${level} id="${escapeHtml(id)}">${renderInline(rawText, pageMap)}</h${level}>`);
      i++;
      continue;
    }

    if (line.startsWith(">")) {
      const quoteLines = [];
      while (i < lines.length && lines[i].startsWith(">")) {
        quoteLines.push(lines[i].replace(/^>\s?/, ""));
        i++;
      }
      out.push(`<blockquote><p>${renderInline(quoteLines.join(" "), pageMap)}</p></blockquote>`);
      continue;
    }

    if (line.includes("|") && i + 1 < lines.length && /^\s*\|?[\s:-]+\|/.test(lines[i + 1])) {
      const headerCells = splitTableRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].includes("|") && lines[i].trim()) {
        rows.push(splitTableRow(lines[i]));
        i++;
      }
      const ths = headerCells.map((c) => `<th>${renderInline(c, pageMap)}</th>`).join("");
      const trs = rows
        .map((r) => `<tr>${r.map((c) => `<td>${renderInline(c, pageMap)}</td>`).join("")}</tr>`)
        .join("");
      out.push(`<table><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`);
      continue;
    }

    if (/^\s*[-*]\s+/.test(line) || /^\s*\d+\.\s+/.test(line)) {
      const ordered = /^\s*\d+\.\s+/.test(line);
      const tag = ordered ? "ol" : "ul";
      const items = [];
      while (
        i < lines.length &&
        (ordered ? /^\s*\d+\.\s+/.test(lines[i]) : /^\s*[-*]\s+/.test(lines[i]))
      ) {
        const content = lines[i].replace(/^\s*(?:[-*]|\d+\.)\s+/, "");
        items.push(`<li>${renderInline(content, pageMap)}</li>`);
        i++;
      }
      out.push(`<${tag}>${items.join("")}</${tag}>`);
      continue;
    }

    const paraLines = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trimStart().startsWith("```") &&
      !lines[i].trimStart().startsWith("$$") &&
      !/^#{1,6}\s+/.test(lines[i]) &&
      !lines[i].startsWith(">") &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i])
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    out.push(`<p>${renderInline(paraLines.join(" "), pageMap)}</p>`);
  }

  return { html: out.join("\n"), headings };
}

export function renderMarkdown(markdown, pageMap = new Map()) {
  return renderMarkdownDocument(markdown, pageMap).html;
}

function splitTableRow(row) {
  return row
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function renderInline(text, pageMap) {
  const codeSpans = [];
  let tokenized = text.replace(/`([^`\n]+)`/g, (_, code) => {
    const idx = codeSpans.length;
    codeSpans.push(`<code>${escapeHtml(code)}</code>`);
    return `\u0000CODE${idx}\u0000`;
  });

  const mathSpans = [];
  tokenized = tokenized.replace(
    /\$\$((?:\\\$|[^$])+?)\$\$|\$(?!\s)((?:\\\$|[^$\n])+?)(?<!\s)\$/g,
    (match) => {
      const idx = mathSpans.length;
      mathSpans.push(escapeHtml(match));
      return `\u0000MATH${idx}\u0000`;
    }
  );

  tokenized = escapeHtml(tokenized);

  tokenized = tokenized.replace(/\[\[([^\]\n]+)\]\]/g, (_, inner) => {
    const [targetPart, aliasPart] = inner.split("|");
    const [rawTarget, hashPart] = targetPart.split("#");
    const slug = path.basename(rawTarget.trim(), ".md");
    const entry = pageMap.get(slug);
    const label = aliasPart ? aliasPart.trim() : entry ? entry.title : slug;
    if (entry) {
      const href = hashPart ? `${entry.url}#${slugifyHeading(hashPart)}` : entry.url;
      return `<a class="wikilink wikilink-${escapeHtml(entry.kind)}" href="${escapeHtml(href)}">${escapeHtml(label)}</a>`;
    }
    return `<span class="wikilink-missing">${escapeHtml(label)}</span>`;
  });

  tokenized = tokenized.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
    const safeUrl = /^https?:\/\/|^\//.test(url) ? url : "#";
    return `<a href="${escapeHtml(safeUrl)}">${label}</a>`;
  });

  tokenized = tokenized.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  tokenized = tokenized.replace(/\*([^*]+)\*/g, "<em>$1</em>");

  return tokenized
    .replace(/\u0000MATH(\d+)\u0000/g, (_, idx) => mathSpans[Number(idx)])
    .replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => codeSpans[Number(idx)]);
}

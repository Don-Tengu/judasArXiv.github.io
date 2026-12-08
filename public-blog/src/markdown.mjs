/**
 * Parse YAML-style frontmatter from a Markdown post.
 * Supports strings, booleans, inline arrays `[a, b]`, and bullet lists.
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
        ? inner
            .split(",")
            .map((item) => stripQuotes(item.trim()))
            .filter(Boolean)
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
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function slugifyHeading(text) {
  return String(text ?? "")
    .toLowerCase()
    .replace(/`[^`]*`/g, (m) => m.slice(1, -1))
    .replace(/\$[^$]*\$/g, "")
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function stripLeadingH1(markdown) {
  return markdown.replace(/^\s*#\s+[^\n]+\n*/, "");
}

/**
 * Estimate reading time in minutes for both CJK and Latin prose.
 * @param {string} markdown
 * @returns {number}
 */
export function estimateReadingTime(markdown) {
  const plain = stripLeadingH1(markdown)
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\$\$[\s\S]*?\$\$/g, " formula ")
    .replace(/\$[^$\n]+\$/g, " x ")
    .replace(/[#>*_`|\[\]()]/g, " ");
  const cjkChars = (plain.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g) || []).length;
  const nonCjkWords = plain
    .replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.ceil(cjkChars / 360 + nonCjkWords / 220);
  return Math.max(1, minutes);
}

/**
 * Summarize markdown body into clean plain text excerpt.
 * @param {string} body
 * @param {number} [maxLen]
 * @returns {string}
 */
export function summarizeMarkdown(body, maxLen = 175) {
  const plain = stripLeadingH1(body)
    .replace(/```[\s\S]*?```/g, "")
    .replace(/\$\$[\s\S]*?\$\$/g, "")
    .replace(/\$[^$\n]+\$/g, "")
    .replace(/\[!([a-zA-Z]+)\]/g, "")
    .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, t, a) => a ?? t)
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#>*`_~-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (plain.length <= maxLen) return plain;
  return `${plain.slice(0, maxLen).trimEnd()}…`;
}

const CODE_KEYWORDS = new Set([
  "const",
  "let",
  "var",
  "function",
  "return",
  "if",
  "else",
  "for",
  "while",
  "do",
  "break",
  "continue",
  "import",
  "export",
  "from",
  "default",
  "async",
  "await",
  "try",
  "catch",
  "throw",
  "new",
  "class",
  "extends",
  "def",
  "elif",
  "pass",
  "yield",
  "lambda",
  "in",
  "not",
  "and",
  "or",
  "is",
  "True",
  "False",
  "None",
  "true",
  "false",
  "null",
  "undefined",
  "fn",
  "pub",
  "mut",
  "impl",
  "struct",
  "enum",
  "match",
  "use",
  "mod",
  "type",
  "interface",
  "int",
  "void",
  "uint64_t",
  "BigInt",
  "assert",
]);

const HASH_COMMENT_LANGS = new Set(["py", "python", "sh", "bash", "zsh", "yaml", "yml", "toml", "rb"]);

function highlightCode(code, lang) {
  const normalizedLang = (lang || "").toLowerCase();
  if (!normalizedLang || normalizedLang === "text" || normalizedLang === "txt") {
    return escapeHtml(code);
  }
  const tokenRe = HASH_COMMENT_LANGS.has(normalizedLang)
    ? /(#[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b\d+(?:\.\d+)?n?\b|\b[A-Za-z_]\w*\b)/g
    : /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b\d+(?:\.\d+)?n?\b|\b[A-Za-z_]\w*\b)/g;
  let result = "";
  let lastIndex = 0;

  for (const match of code.matchAll(tokenRe)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      result += escapeHtml(code.slice(lastIndex, idx));
    }
    const tok = match[0];
    if (tok.startsWith("//") || tok.startsWith("#") || tok.startsWith("/*")) {
      result += `<span class="tok-comment">${escapeHtml(tok)}</span>`;
    } else if (tok.startsWith('"') || tok.startsWith("'") || tok.startsWith("`")) {
      result += `<span class="tok-string">${escapeHtml(tok)}</span>`;
    } else if (/^\d/.test(tok)) {
      result += `<span class="tok-number">${escapeHtml(tok)}</span>`;
    } else if (CODE_KEYWORDS.has(tok)) {
      result += `<span class="tok-keyword">${escapeHtml(tok)}</span>`;
    } else if (/^[A-Z]/.test(tok)) {
      result += `<span class="tok-type">${escapeHtml(tok)}</span>`;
    } else {
      result += escapeHtml(tok);
    }
    lastIndex = idx + tok.length;
  }

  if (lastIndex < code.length) {
    result += escapeHtml(code.slice(lastIndex));
  }
  return result;
}

const CALLOUT_LABELS = {
  note: "NOTE",
  tip: "TIP",
  important: "IMPORTANT",
  warning: "WARNING",
  caution: "CAUTION",
  theorem: "THEOREM",
  proof: "PROOF",
  example: "EXAMPLE",
};

/**
 * Render Markdown into HTML + extracted heading outline.
 * @param {string} markdown
 * @param {{ copyLabel?: string }} [options]
 * @returns {{ html: string, headings: Array<{ level: number, id: string, text: string }> }}
 */
export function renderMarkdownDocument(markdown, options = {}) {
  const copyLabel = options.copyLabel ?? "Copy";
  const lines = markdown.replace(/\r\n/g, "\n").replace(/<!--[\s\S]*?-->/g, "").split("\n");
  const out = [];
  const headings = [];
  const usedIds = new Map();
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code blocks
    if (line.trimStart().startsWith("```")) {
      const lang = line.trim().slice(3).trim();
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trimStart().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      i++;
      const rawCode = codeLines.join("\n");
      const displayLang = lang || "code";
      const cls = lang ? ` class="language-${escapeHtml(lang)}"` : "";
      out.push(`<figure class="code-block">
  <div class="code-block-header">
    <span class="code-lang">${escapeHtml(displayLang)}</span>
    <button type="button" class="code-copy-btn" data-copy-label="${escapeHtml(copyLabel)}">${escapeHtml(copyLabel)}</button>
  </div>
  <pre><code${cls}>${highlightCode(rawCode, lang)}</code></pre>
</figure>`);
      continue;
    }

    // Display math blocks $$...$$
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
      out.push('<hr />');
      i++;
      continue;
    }

    // Headings
    const headingMatch = line.match(/^(#{1,6})\s+(.*)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const rawText = headingMatch[2].trim();
      const plainText = rawText
        .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, t, a) => a ?? t)
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
      let id = slugifyHeading(plainText) || "section";
      const count = usedIds.get(id) ?? 0;
      usedIds.set(id, count + 1);
      if (count > 0) id = `${id}-${count}`;

      if (level >= 2 && level <= 3) {
        headings.push({ level, id, text: plainText });
      }
      const anchor =
        level >= 2 && level <= 3
          ? `<a class="heading-anchor" href="#${escapeHtml(id)}" aria-label="Link to section">#</a>`
          : "";
      out.push(
        `<h${level} id="${escapeHtml(id)}">${renderInline(rawText)}${anchor}</h${level}>`
      );
      i++;
      continue;
    }

    // Blockquotes & Callouts
    if (line.trimStart().startsWith(">")) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trimStart().startsWith(">")) {
        quoteLines.push(lines[i].replace(/^\s*>\s?/, ""));
        i++;
      }

      const first = quoteLines[0] ?? "";
      const calloutMatch = first.match(/^\[!([A-Za-z]+)\]\s*(.*)$/);
      if (calloutMatch) {
        const rawKind = calloutMatch[1].toLowerCase();
        const kind = CALLOUT_LABELS[rawKind] ? rawKind : "note";
        const badge = CALLOUT_LABELS[kind];
        const customTitle = calloutMatch[2]?.trim();
        const innerMd = quoteLines.slice(1).join("\n").trim();
        const innerHtml = innerMd
          ? renderMarkdownDocument(innerMd, options).html
          : "";
        out.push(`<aside class="callout callout-${escapeHtml(kind)}">
  <div class="callout-header">
    <span class="callout-badge">${escapeHtml(badge)}</span>
    ${customTitle ? `<span class="callout-title">${renderInline(customTitle)}</span>` : ""}
  </div>
  ${innerHtml ? `<div class="callout-body">${innerHtml}</div>` : ""}
</aside>`);
      } else {
        const innerHtml = renderMarkdownDocument(quoteLines.join("\n"), options).html;
        out.push(`<blockquote>${innerHtml}</blockquote>`);
      }
      continue;
    }

    // Markdown Tables
    if (line.includes("|") && i + 1 < lines.length && /^\s*\|?[\s:-]+\|/.test(lines[i + 1])) {
      const headerCells = splitTableRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].includes("|") && lines[i].trim()) {
        rows.push(splitTableRow(lines[i]));
        i++;
      }
      const ths = headerCells.map((c) => `<th>${renderInline(c)}</th>`).join("");
      const trs = rows
        .map((r) => `<tr>${r.map((c) => `<td>${renderInline(c)}</td>`).join("")}</tr>`)
        .join("");
      out.push(
        `<div class="table-wrap"><table><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`
      );
      continue;
    }

    // Standalone image line ![alt](url)
    const imgMatch = line.trim().match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      const alt = escapeHtml(imgMatch[1]);
      const src = sanitizeUrl(imgMatch[2]);
      out.push(
        `<figure class="post-figure"><img src="${escapeHtml(src)}" alt="${alt}" loading="lazy" />${alt ? `<figcaption>${alt}</figcaption>` : ""}</figure>`
      );
      i++;
      continue;
    }

    // Ordered / unordered lists (supports continuation lines indented under item)
    if (/^\s*[-*]\s+/.test(line) || /^\s*\d+\.\s+/.test(line)) {
      const ordered = /^\s*\d+\.\s+/.test(line);
      const tag = ordered ? "ol" : "ul";
      const items = [];
      while (
        i < lines.length &&
        (ordered ? /^\s*\d+\.\s+/.test(lines[i]) : /^\s*[-*]\s+/.test(lines[i]))
      ) {
        const itemLines = [lines[i].replace(/^\s*(?:[-*]|\d+\.)\s+/, "")];
        i++;
        while (
          i < lines.length &&
          lines[i].trim() &&
          !/^\s*(?:[-*]|\d+\.)\s+/.test(lines[i]) &&
          !/^#{1,6}\s+/.test(lines[i]) &&
          !lines[i].trimStart().startsWith("```") &&
          !lines[i].trimStart().startsWith("$$") &&
          !lines[i].trimStart().startsWith(">") &&
          /^\s{2,}/.test(lines[i])
        ) {
          itemLines.push(lines[i].trim());
          i++;
        }
        items.push(`<li>${renderInline(itemLines.join(" "))}</li>`);
      }
      out.push(`<${tag}>${items.join("")}</${tag}>`);
      continue;
    }

    // Paragraph
    const paraLines = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trimStart().startsWith("```") &&
      !lines[i].trimStart().startsWith("$$") &&
      !/^#{1,6}\s+/.test(lines[i]) &&
      !lines[i].trimStart().startsWith(">") &&
      !/^---+$/.test(lines[i].trim()) &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !/^\s*\d+\.\s+/.test(lines[i]) &&
      !(lines[i].includes("|") && i + 1 < lines.length && /^\s*\|?[\s:-]+\|/.test(lines[i + 1]))
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    out.push(`<p>${renderInline(paraLines.join(" "))}</p>`);
  }

  return { html: out.join("\n"), headings };
}

export function renderMarkdown(markdown, options = {}) {
  return renderMarkdownDocument(markdown, options).html;
}

function splitTableRow(row) {
  return row
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function sanitizeUrl(url) {
  const trimmed = String(url ?? "").trim();
  if (/^(https?:\/\/|\/|\.\/|\.\.\/)/.test(trimmed)) {
    return trimmed;
  }
  return "#";
}

function renderInline(text) {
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

  // Inline image
  tokenized = tokenized.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, url) => {
    return `<img src="${escapeHtml(sanitizeUrl(url))}" alt="${alt}" loading="lazy" />`;
  });

  // Links
  tokenized = tokenized.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
    const safeUrl = sanitizeUrl(url);
    const external = /^https?:\/\//.test(safeUrl)
      ? ' target="_blank" rel="noopener noreferrer"'
      : "";
    return `<a href="${escapeHtml(safeUrl)}"${external}>${label}</a>`;
  });

  // Fallback for [[wikilinks]] if user drops a wiki-formatted draft into posts/
  tokenized = tokenized.replace(/\[\[([^\]\n]+)\]\]/g, (_, inner) => {
    const [targetPart, aliasPart] = inner.split("|");
    const label = (aliasPart || targetPart).trim();
    return `<span class="concept-chip">${label}</span>`;
  });

  tokenized = tokenized.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  tokenized = tokenized.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  tokenized = tokenized.replace(/~~([^~]+)~~/g, "<del>$1</del>");

  return tokenized
    .replace(/\u0000MATH(\d+)\u0000/g, (_, idx) => mathSpans[Number(idx)])
    .replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => codeSpans[Number(idx)]);
}

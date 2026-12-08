(() => {
  const $ = (s) => document.querySelector(s);
  const root = document.documentElement;
  const BASE_PATH = (document.querySelector('meta[name="base-path"]')?.getAttribute("content") || "").replace(/\/+$/, "");

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str ?? "";
    return div.innerHTML;
  }

  // Theme toggle (persisted across pages)
  const themeBtn = $("#theme");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const dark = matchMedia("(prefers-color-scheme:dark)").matches;
      const cur = root.dataset.theme || (dark ? "dark" : "light");
      const next = cur === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {
        // Ignore
      }
    });
  }

  // Subtle pointer radial light
  window.addEventListener(
    "pointermove",
    (e) => {
      root.style.setProperty("--mx", `${e.clientX}px`);
      root.style.setProperty("--my", `${e.clientY}px`);
    },
    { passive: true }
  );

  // Kinetic Full-Page Stage + Sliding Panel (Home page)
  const dataScript = $("#blog-data");
  const stage = $("#stage");
  const panel = $("#panel");
  const ticks = $("#ticks");
  const meta = $("#meta");

  if (dataScript && stage && panel && ticks && meta) {
    const payload = JSON.parse(dataScript.textContent || "{}");
    const SITE_NAME = payload.siteName || "JudasArXiv";
    const EMPTY_NOTE = payload.emptyNote || "The first posts are on the way.";
    const T = payload.topics || [];

    let i = 0;
    let isOpen = false;

    const requestedTopic = new URLSearchParams(window.location.search).get("topic");
    if (requestedTopic) {
      const found = T.findIndex((t) => t.name === requestedTopic);
      if (found !== -1) i = found;
    }
    if (window.location.hash === "#open" && T.length) {
      isOpen = true;
    }

    function mk(text, d) {
      const el = document.createElement("div");
      el.className = "word";
      el.style.setProperty("--d", d);
      let n = 0;
      text
        .split(/\s+/)
        .filter(Boolean)
        .forEach((w) => {
          const s = document.createElement("span");
          s.className = "w";
          Array.from(w).forEach((ch) => {
            const l = document.createElement("span");
            l.className = "l";
            l.textContent = ch;
            l.style.setProperty("--i", n++);
            s.append(l);
          });
          el.append(s, " ");
        });
      return el;
    }

    function fit(el) {
      const wasIn = el.classList.contains("in");
      if (wasIn) el.classList.remove("in");
      let lo = 16;
      let hi = Math.min(window.innerHeight * 0.2, 136);
      const maxH = window.innerHeight * 0.32;
      for (let k = 0; k < 14; k++) {
        const m = (lo + hi) / 2;
        el.style.fontSize = `${m}px`;
        if (el.scrollHeight > maxH || el.scrollWidth > el.clientWidth + 1) {
          hi = m;
        } else {
          lo = m;
        }
      }
      el.style.fontSize = `${lo}px`;
    }

    function show(text, d, animate = true) {
      stage.querySelectorAll(".word.out").forEach((e) => e.remove());
      const old = stage.querySelector(".word:not(.out)");
      const el = mk(text, d);
      stage.append(el);
      fit(el);
      if (animate) {
        el.classList.add("in");
        const letters = el.querySelectorAll(".l").length;
        setTimeout(() => el.classList.remove("in"), 1000 + letters * 26);
      }
      if (old) {
        old.classList.remove("in");
        old.classList.add("out");
        old.style.setProperty("--d", d);
        setTimeout(() => old.remove(), 900);
      }
    }

    function renderPanel() {
      const t = T[i];
      if (!t) return;
      panel.scrollTop = 0;
      if (!t.posts.length) {
        panel.innerHTML = `<div class="inner"><p class="empty">${escapeHtml(EMPTY_NOTE)}</p></div>`;
        return;
      }
      panel.innerHTML = `<div class="inner">${t.posts
        .map((p) => {
          const more = (p.topics || []).filter((n) => n !== t.name);
          const alsoLine = more.length
            ? `<div class="also">Also in ${escapeHtml(more.join(" · "))}</div>`
            : "";
          return `<a class="row" href="${escapeHtml(p.url || "#")}">
            <time datetime="${escapeHtml(p.date)}">${escapeHtml(p.displayDate)}</time>
            <div>
              <h3>${escapeHtml(p.title)}</h3>
              <p>${escapeHtml(p.summary)}</p>
              ${alsoLine}
            </div>
            <span class="arr" aria-hidden="true">↗</span>
          </a>`;
        })
        .join("")}</div>`;
    }

    function ui() {
      const t = T[i];
      if (!t) return;
      const pad = (n) => String(n).padStart(2, "0");
      root.style.setProperty("--h", t.hue);
      stage.setAttribute("aria-label", `Open ${t.name}`);
      [...ticks.children].forEach((b, k) => b.setAttribute("aria-current", String(k === i)));
      meta.innerHTML = `${pad(i + 1)} / ${pad(T.length)} · ${t.posts.length} ${
        t.posts.length === 1 ? "post" : "posts"
      }<span class="hint"> · ${
        isOpen ? "Esc to go back" : "Click or press Enter to open"
      }</span>`;
    }

    function go(n, d) {
      if (T.length <= 1) return;
      i = (n + T.length) % T.length;
      ui();
      show(T[i].name, d);
      if (isOpen) renderPanel();
    }

    function setOpen(v) {
      if (!T.length) return;
      isOpen = v;
      document.body.classList.toggle("open", v);
      if (v) renderPanel();
      ui();
    }

    if (!T.length) {
      document.body.classList.add("empty");
      stage.style.cursor = "default";
      show(SITE_NAME, 1);
      const n = document.createElement("p");
      n.className = "note";
      n.textContent = EMPTY_NOTE;
      document.body.append(n);
    } else {
      T.forEach((t, k) => {
        const b = document.createElement("button");
        b.type = "button";
        b.innerHTML = "<i></i>";
        b.setAttribute("aria-label", t.name);
        b.onclick = () => {
          if (k !== i) go(k, k > i ? 1 : -1);
        };
        ticks.append(b);
      });

      const prevBtn = $("#prev");
      const nextBtn = $("#next");
      if (T.length <= 1) {
        if (prevBtn) prevBtn.disabled = true;
        if (nextBtn) nextBtn.disabled = true;
      }
      prevBtn?.addEventListener("click", () => go(i - 1, -1));
      nextBtn?.addEventListener("click", () => go(i + 1, 1));
      $("#close")?.addEventListener("click", () => setOpen(false));

      let sx = 0;
      let moved = false;
      stage.addEventListener("pointerdown", (e) => {
        sx = e.clientX;
        moved = false;
      });
      stage.addEventListener("pointerup", (e) => {
        const dx = e.clientX - sx;
        if (Math.abs(dx) > 60) {
          moved = true;
          go(i + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
        }
      });
      stage.addEventListener("click", () => {
        if (moved) {
          moved = false;
          return;
        }
        if (!isOpen) setOpen(true);
      });

      window.addEventListener("keydown", (e) => {
        const dialogEl = $("#search-dialog");
        const activeTag = document.activeElement?.tagName;
        if (dialogEl?.open || /INPUT|TEXTAREA|SELECT/.test(activeTag || "")) return;
        if (e.metaKey || e.ctrlKey || e.altKey) return;

        if (e.key === "ArrowRight") {
          go(i + 1, 1);
        } else if (e.key === "ArrowLeft") {
          go(i - 1, -1);
        } else if (e.key === "Escape" || (e.key === "ArrowUp" && isOpen && panel.scrollTop === 0)) {
          setOpen(false);
        } else if (
          (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") &&
          !isOpen &&
          !e.target.closest("a,#theme,.arrow,.ticks")
        ) {
          e.preventDefault();
          setOpen(true);
        }
      });

      if (isOpen) {
        document.body.classList.add("open");
        renderPanel();
      }
      ui();
      show(T[i].name, 1, !isOpen);
      (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => {
        stage.querySelectorAll(".word:not(.out)").forEach(fit);
      });
    }

    window.addEventListener("resize", () => {
      stage.querySelectorAll(".word:not(.out)").forEach(fit);
    });
  }

  // Copy button for code blocks
  document.querySelectorAll(".code-copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const codeEl = btn.closest(".code-block")?.querySelector("pre code");
      if (!codeEl) return;
      const defaultLabel = btn.getAttribute("data-copy-label") || "Copy";
      try {
        await navigator.clipboard.writeText(codeEl.textContent || "");
        btn.textContent = "Copied";
        setTimeout(() => {
          btn.textContent = defaultLabel;
        }, 1500);
      } catch {
        // Clipboard unavailable
      }
    });
  });

  // Command Palette Search (⌘K / Ctrl+K)
  let cachedIndex = null;
  let selectedIndex = 0;

  async function loadSearchIndex() {
    if (cachedIndex) return cachedIndex;
    const res = await fetch(`${BASE_PATH}/search-index.json`);
    cachedIndex = res.ok ? await res.json() : [];
    return cachedIndex;
  }

  const dialog = $("#search-dialog");
  const modalInput = $("#search-modal-input");
  const modalResults = $("#search-modal-results");
  const openSearchBtn = $("#open-search-btn");
  const closeBtn = $("#close-search-btn");

  function renderSearchResults(items) {
    if (!modalResults) return;
    const q = (modalInput?.value || "").trim().toLowerCase();
    const matches = items
      .filter((item) => {
        if (!q) return true;
        const hay = [item.title, item.summary, ...(item.tags || [])].join(" ").toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 14);

    if (!matches.length) {
      const emptyMsg = modalResults.getAttribute("data-empty-msg") || "Nothing here yet.";
      modalResults.innerHTML = `<li class="search-empty">${escapeHtml(emptyMsg)}</li>`;
      selectedIndex = -1;
      return;
    }

    selectedIndex = Math.max(0, Math.min(selectedIndex, matches.length - 1));
    modalResults.innerHTML = matches
      .map(
        (item, idx) => `<li class="search-result-item${idx === selectedIndex ? " selected" : ""}">
          <a href="${escapeHtml(item.url)}">
            <div class="search-result-top">
              <span class="search-result-title">${escapeHtml(item.title)}</span>
              <span class="search-result-meta">${item.lang === "zh-Hant" ? "繁體中文" : "EN"} · ${escapeHtml(item.date)}</span>
            </div>
          </a>
        </li>`
      )
      .join("");
  }

  async function openModal() {
    if (!dialog) return;
    dialog.showModal();
    selectedIndex = 0;
    modalInput?.focus();
    renderSearchResults(await loadSearchIndex());
  }

  openSearchBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    openModal();
  });

  if (dialog) {
    closeBtn?.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
    modalInput?.addEventListener("input", async () => {
      selectedIndex = 0;
      renderSearchResults(await loadSearchIndex());
    });
    modalInput?.addEventListener("keydown", (e) => {
      const items = modalResults?.querySelectorAll(".search-result-item");
      if (!items || !items.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        selectedIndex = (selectedIndex + 1) % items.length;
        items.forEach((el, i) => el.classList.toggle("selected", i === selectedIndex));
        items[selectedIndex]?.scrollIntoView({ block: "nearest" });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        selectedIndex = (selectedIndex - 1 + items.length) % items.length;
        items.forEach((el, i) => el.classList.toggle("selected", i === selectedIndex));
        items[selectedIndex]?.scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter") {
        const activeLink = items[selectedIndex]?.querySelector("a");
        if (activeLink) {
          e.preventDefault();
          window.location.href = activeLink.getAttribute("href") || `${BASE_PATH}/`;
        }
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openModal();
    }
  });

  // KaTeX auto-render
  document.addEventListener("DOMContentLoaded", () => {
    if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(document.body, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false },
          { left: "\\[", right: "\\]", display: true },
        ],
        throwOnError: false,
      });
    }
  });
})();

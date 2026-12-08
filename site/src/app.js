(() => {
  let cachedIndex = null;

  async function loadSearchIndex() {
    if (cachedIndex) return cachedIndex;
    const res = await fetch("/search-index.json");
    cachedIndex = res.ok ? await res.json() : [];
    return cachedIndex;
  }

  function escapeText(str) {
    const div = document.createElement("div");
    div.textContent = str ?? "";
    return div.innerHTML;
  }

  function renderResults(listEl, items, query) {
    const q = query.trim().toLowerCase();
    const matches = q
      ? items.filter((item) => {
          const hay = [item.title, item.kind, item.excerpt].join(" ").toLowerCase();
          return hay.includes(q);
        })
      : items.slice(0, 14);

    if (!matches.length) {
      listEl.innerHTML = `<li class="meta">No matching TOCs or notes.</li>`;
      return;
    }

    listEl.innerHTML = matches
      .slice(0, 20)
      .map(
        (item) => `<li>
          <a href="${escapeText(item.url)}">${escapeText(item.title)}</a>
          <span class="badge badge-${escapeText(item.kind)}">${escapeText(item.kind)}</span>
          ${item.updated ? `<div class="meta">Updated ${escapeText(item.updated)}</div>` : ""}
        </li>`
      )
      .join("");
  }

  const dialog = document.getElementById("search-dialog");
  const modalInput = document.getElementById("search-modal-input");
  const modalResults = document.getElementById("search-modal-results");
  const openBtn = document.getElementById("open-search-btn");

  async function openModal() {
    if (!dialog) return;
    dialog.showModal();
    modalInput.focus();
    const items = await loadSearchIndex();
    renderResults(modalResults, items, modalInput.value);
  }

  if (openBtn && dialog) {
    openBtn.addEventListener("click", (e) => {
      e.preventDefault();
      openModal();
    });
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
    modalInput?.addEventListener("input", async () => {
      const items = await loadSearchIndex();
      renderResults(modalResults, items, modalInput.value);
    });
  }

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openModal();
    }
  });

  const pageInput = document.getElementById("search-page-input");
  const pageResults = document.getElementById("search-page-results");
  if (pageInput && pageResults) {
    loadSearchIndex().then((items) => {
      renderResults(pageResults, items, pageInput.value);
      pageInput.addEventListener("input", () => renderResults(pageResults, items, pageInput.value));
    });
  }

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

    const closeAllBreadcrumbs = () => {
      document.querySelectorAll(".breadcrumb-step.open").forEach((step) => {
        step.classList.remove("open");
        const btn = step.querySelector(".breadcrumb-toggle");
        const menu = step.querySelector(".breadcrumb-dropdown");
        if (btn) btn.setAttribute("aria-expanded", "false");
        if (menu) menu.hidden = true;
      });
    };

    document.querySelectorAll(".breadcrumb-toggle").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const step = btn.closest(".breadcrumb-step");
        const menu = step?.querySelector(".breadcrumb-dropdown");
        if (!step || !menu) return;
        const willOpen = !step.classList.contains("open");
        closeAllBreadcrumbs();
        if (willOpen) {
          step.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
          menu.hidden = false;
        }
      });
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest?.(".breadcrumb-step.has-alternatives")) {
        closeAllBreadcrumbs();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllBreadcrumbs();
    });
  });
})();

(function () {
  // Opcjonalny adres publicznego Gista ("Tablica na żywo" tylko do odczytu dla uczniów).
  // Wklej pełny URL np. "https://gist.github.com/twoj-login/..." lub zostaw "", aby ukryć przycisk.
  const LIVE_BOARD_URL = "";

  // Theme persistence (dark / light)
  const themeBtn = document.getElementById("themeToggle");
  try {
    if (localStorage.getItem("pzc_theme") === "light") {
      document.body.classList.add("light");
    }
  } catch (_) {}

  if (themeBtn) {
    const syncLabel = () => {
      themeBtn.textContent = document.body.classList.contains("light") ? "🌙 Tryb ciemny" : "☀️ Tryb jasny";
    };
    syncLabel();
    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("light");
      try {
        localStorage.setItem("pzc_theme", document.body.classList.contains("light") ? "light" : "dark");
      } catch (_) {}
      syncLabel();
    });
  }

  // Optional "Tablica na żywo" link in header
  if (LIVE_BOARD_URL && LIVE_BOARD_URL.trim()) {
    const nav = document.querySelector(".nav-links");
    if (nav) {
      const a = document.createElement("a");
      a.href = LIVE_BOARD_URL.trim();
      a.target = "_blank";
      a.rel = "noopener";
      a.className = "nav-pill live-board-pill";
      a.textContent = "📌 Tablica na żywo";
      nav.insertBefore(a, themeBtn || null);
    }
  }

  function openCard(card) {
    if (!card) return;
    card.classList.remove("collapsed");
    card.classList.remove("hidden-by-filter");
    const b = card.querySelector(".week-toggle");
    if (b) b.textContent = "Zwiń ▲";
  }

  function focusCard(card) {
    if (!card) return;
    openCard(card);
    card.scrollIntoView({ behavior: "smooth", block: "start" });
    card.classList.add("highlight-pulse");
    setTimeout(() => card.classList.remove("highlight-pulse"), 2200);
  }

  function normalizeLessonCode(raw) {
    const clean = String(raw || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
    const m = clean.match(/^(PP|U1|U2|W1|W4|TS)(\d{1,2})$/);
    if (!m) return clean;
    return m[1] + m[2].padStart(2, "0");
  }

  function resolveHashTarget() {
    const raw = decodeURIComponent((window.location.hash || "").replace(/^#/, "")).trim();
    if (!raw) return null;
    const byId = document.getElementById(raw) || document.getElementById(raw.toUpperCase()) || document.getElementById(raw.toLowerCase());
    if (byId && byId.classList.contains("week-card")) return byId;
    const mL = raw.toUpperCase().match(/^L0*(\d+)$/);
    if (mL) {
      const padId = "L" + mL[1].padStart(2, "0");
      const el = document.getElementById(padId) || document.getElementById("l" + mL[1]);
      if (el) return el;
    }
    const normCode = normalizeLessonCode(raw);
    if (normCode) {
      const el = document.querySelector('.week-card[data-code="' + normCode + '"]');
      if (el) return el;
    }
    return null;
  }

  function handleHashOpen() {
    const target = resolveHashTarget();
    if (target) {
      focusCard(target);
    }
  }

  // Lesson code jump forms (on index.html and kursy/*.html)
  const inKursyDir = window.location.pathname.indexOf("/kursy/") !== -1 || !!document.querySelector(".week-card[data-code]");
  document.querySelectorAll(".code-jump-form").forEach((form) => {
    const input = form.querySelector(".code-jump-input");
    const errEl = form.querySelector(".code-jump-msg");
    if (!input) return;
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const code = normalizeLessonCode(input.value);
      const map = window.PZC_CODES || {};
      const entry = map[code];
      if (!entry) {
        if (errEl) {
          errEl.textContent = "Nieznany kod. Przykład: TS07, W104, W413, PP03, U105, U206.";
          errEl.classList.add("visible");
        }
        input.focus();
        return;
      }
      if (errEl) {
        errEl.textContent = "";
        errEl.classList.remove("visible");
      }
      const samePageCard = document.querySelector('.week-card[data-code="' + code + '"]');
      if (samePageCard) {
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, "", "#" + entry.anchor);
        }
        focusCard(samePageCard);
        return;
      }
      const prefix = inKursyDir ? "" : "kursy/";
      window.location.href = prefix + entry.course + ".html#" + entry.anchor;
    });
  });

  // Collapsible week/homework cards
  document.querySelectorAll(".week-header").forEach((hdr) => {
    hdr.addEventListener("click", () => {
      const card = hdr.closest(".week-card");
      if (!card) return;
      card.classList.toggle("collapsed");
      const btn = hdr.querySelector(".week-toggle");
      if (btn) btn.textContent = card.classList.contains("collapsed") ? "Rozwiń ▼" : "Zwiń ▲";
    });
  });

  const expandAllBtn = document.getElementById("expandAllBtn");
  const collapseAllBtn = document.getElementById("collapseAllBtn");
  if (expandAllBtn) {
    expandAllBtn.addEventListener("click", () => {
      document.querySelectorAll(".week-card").forEach((c) => openCard(c));
    });
  }
  if (collapseAllBtn) {
    collapseAllBtn.addEventListener("click", () => {
      document.querySelectorAll(".week-card").forEach((c) => {
        c.classList.add("collapsed");
        const b = c.querySelector(".week-toggle");
        if (b) b.textContent = "Rozwiń ▼";
      });
    });
  }

  // Search filter across week/homework cards or landing course cards
  const searchInput = document.getElementById("searchTasks");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();
      const cards = document.querySelectorAll(".week-card, .course-card");
      cards.forEach((card) => {
        if (!q) {
          card.classList.remove("hidden-by-filter");
          card.style.display = "";
          return;
        }
        const code = (card.getAttribute("data-code") || "").toLowerCase();
        const match = card.textContent.toLowerCase().includes(q) || (code && code.includes(q));
        if (card.classList.contains("week-card")) {
          card.classList.toggle("hidden-by-filter", !match);
          if (match) openCard(card);
        } else {
          card.style.display = match ? "" : "none";
        }
      });
    });
  }

  // Jump pills smoothly open target card
  document.querySelectorAll(".week-pill[href^='#']").forEach((pill) => {
    pill.addEventListener("click", () => {
      const targetId = pill.getAttribute("href").slice(1);
      const target = document.getElementById(targetId);
      if (target) openCard(target);
      document.querySelectorAll(".week-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
    });
  });

  // Print single worksheet card
  document.querySelectorAll(".print-card-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".week-card");
      if (!card) return;
      openCard(card);
      document.querySelectorAll(".week-card.print-target").forEach((el) => el.classList.remove("print-target"));
      card.classList.add("print-target");
      document.body.classList.add("print-single");
      const cleanup = () => {
        document.body.classList.remove("print-single");
        card.classList.remove("print-target");
      };
      window.addEventListener("afterprint", cleanup, { once: true });
      window.print();
      setTimeout(cleanup, 1200);
    });
  });

  // Copy code buttons (fallback included)
  function copyText(text, btn, idleText) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        btn.textContent = "Skopiowano!";
        setTimeout(() => { btn.textContent = idleText; }, 1400);
      }).catch(() => fallbackCopy(text, btn, idleText));
    } else {
      fallbackCopy(text, btn, idleText);
    }
  }

  function fallbackCopy(text, btn, idleText) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); btn.textContent = "Skopiowano!"; } catch (_) {}
    document.body.removeChild(ta);
    setTimeout(() => { btn.textContent = idleText; }, 1400);
  }

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    const idleText = btn.textContent || "Kopiuj";
    btn.addEventListener("click", () => {
      const wrap = btn.closest(".code-wrap");
      const codeEl = wrap ? wrap.querySelector("pre code") : null;
      if (!codeEl) return;
      copyText(codeEl.textContent, btn, idleText);
    });
  });

  window.addEventListener("hashchange", handleHashOpen);
  handleHashOpen();
})();

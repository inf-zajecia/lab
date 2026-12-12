(function () {
  "use strict";

  // Opcjonalny adres publicznego Gista ("Tablica na żywo" tylko do odczytu dla uczniów).
  // Wklej pełny URL np. "https://gist.github.com/twoj-login/..." lub zostaw "", aby ukryć przycisk.
  const LIVE_BOARD_URL = "";

  const rootPrefix = (document.body && document.body.getAttribute("data-root")) || "";

  // 1. Szata Keynote (jasna domyślnie + przełącznik Tryb ciemny / Tryb jasny)
  const themeBtn = document.getElementById("themeToggle");
  try {
    if (localStorage.getItem("pzc_theme") === "dark") {
      document.body.classList.add("dark");
    }
  } catch (_) {}

  if (themeBtn) {
    const syncLabel = () => {
      themeBtn.textContent = document.body.classList.contains("dark") ? "☀️ Tryb jasny" : "🌙 Tryb ciemny";
    };
    syncLabel();
    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      try {
        localStorage.setItem("pzc_theme", document.body.classList.contains("dark") ? "dark" : "light");
      } catch (_) {}
      syncLabel();
    });
  }

  // 2. Opcjonalny przycisk "Tablica na żywo"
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

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatInlineSimple(s) {
    return esc(s)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>");
  }

  function normalizeLessonCode(raw) {
    const clean = String(raw || "").trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
    const m = clean.match(/^(PP|U1|U2|W1|W4|TS)(\d{1,2})$/);
    if (m) return m[1] + m[2].padStart(2, "0");
    // Jeśli na stronie konkretnego kursu ktoś wpisze np. "L7" lub "7", dopasuj prefiks kursu
    const pagePrefix = document.body && document.body.getAttribute("data-course-prefix");
    const mNum = clean.match(/^L?(\d{1,2})$/);
    if (pagePrefix && mNum) {
      return pagePrefix + mNum[1].padStart(2, "0");
    }
    return clean;
  }

  function rememberCode(code) {
    try {
      const raw = localStorage.getItem("pzc_recent_codes");
      const list = raw ? JSON.parse(raw) : [];
      const next = [code].concat(list.filter((c) => c !== code)).slice(0, 6);
      localStorage.setItem("pzc_recent_codes", JSON.stringify(next));
    } catch (_) {}
  }

  function renderRecentCodes() {
    const wrap = document.getElementById("recentCodes");
    if (!wrap) return;
    const map = window.PZC_CODES || {};
    let list = [];
    try {
      const raw = localStorage.getItem("pzc_recent_codes");
      if (raw) list = JSON.parse(raw);
    } catch (_) {}
    const valid = (Array.isArray(list) ? list : []).filter((c) => map[c]);
    if (!valid.length) {
      wrap.innerHTML = '<span>Przykłady kodów:</span>' +
        ["TS07", "W104", "W413", "PP03", "U105", "U206"]
          .filter((c) => map[c])
          .map((c) => '<a class="recent-pill" href="' + rootPrefix + "lekcja.html#" + c + '">' + c + "</a>")
          .join("");
      return;
    }
    wrap.innerHTML = "<span>Ostatnio otwierane:</span>" +
      valid.map((c) => '<a class="recent-pill" href="' + rootPrefix + "lekcja.html#" + c + '">' + esc(c) + "</a>").join("");
  }

  // 3. Niezawodny skok po kodzie lekcji (Brave / Edge / Chrome / Firefox / file:///)
  function handleCodeJump(input, errEl) {
    const code = normalizeLessonCode(input.value);
    const map = window.PZC_CODES || {};
    const entry = map[code];
    if (!entry) {
      if (errEl) {
        errEl.textContent = "Nieznany kod lekcji. Wpisz np. TS07, W104, W413, PP03, U105 lub U206.";
        errEl.classList.add("visible");
      }
      input.focus();
      return;
    }
    if (errEl) {
      errEl.textContent = "";
      errEl.classList.remove("visible");
    }
    rememberCode(code);

    const isFocusPage = !!document.getElementById("focusLessonMount");
    if (isFocusPage) {
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", "#" + code);
      } else {
        window.location.hash = "#" + code;
      }
      renderFocusLesson(code);
      return;
    }
    window.location.assign(rootPrefix + "lekcja.html#" + code);
  }

  document.querySelectorAll(".code-jump-form").forEach((form) => {
    const input = form.querySelector(".code-jump-input");
    const errEl = form.querySelector(".code-jump-msg");
    const submitBtn = form.querySelector(".code-jump-btn, button[type='submit'], button[type='button']");
    if (!input) return;

    let lastFire = 0;
    const trigger = (e) => {
      if (e) e.preventDefault();
      const now = Date.now();
      if (now - lastFire < 120) return;
      lastFire = now;
      handleCodeJump(input, errEl);
    };

    form.addEventListener("submit", trigger);
    if (submitBtn) {
      submitBtn.addEventListener("click", trigger);
    }
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        trigger(e);
      }
    });
  });

  // 4. Widok skupienia lekcja.html (1 ekran = 1 lekcja po kodzie)
  function getCodeFromLocation() {
    const h = decodeURIComponent((window.location.hash || "").replace(/^#/, "")).trim();
    if (h) return normalizeLessonCode(h);
    try {
      const sp = new URLSearchParams(window.location.search);
      const q = sp.get("kod") || sp.get("code") || "";
      if (q) return normalizeLessonCode(q);
    } catch (_) {}
    return "";
  }

  function wireCopyButtons(scope) {
    (scope || document).querySelectorAll(".copy-btn").forEach((btn) => {
      if (btn.dataset.wired) return;
      btn.dataset.wired = "1";
      const idleText = btn.textContent || "Kopiuj";
      btn.addEventListener("click", () => {
        const wrap = btn.closest(".code-wrap");
        const codeEl = wrap ? wrap.querySelector("pre code") : null;
        if (!codeEl) return;
        copyText(codeEl.textContent, btn, idleText);
      });
    });
  }

  function renderFocusLesson(forceCode) {
    const mount = document.getElementById("focusLessonMount");
    if (!mount) return;
    const all = window.PZC_LESSONS || {};
    const code = forceCode || getCodeFromLocation() || "TS01";
    const data = all[code];

    const navBack = document.getElementById("courseIndexLink");
    const codeInp = document.querySelector(".code-jump-input");
    if (codeInp && data) codeInp.value = data.code;

    if (!data) {
      mount.innerHTML =
        '<section class="hero"><h1>Nie znaleziono lekcji o kodzie <code>' + esc(code || "?") + '</code></h1>' +
        '<p>Sprawdź kod na tablicy lub na Slajdzie 1 prezentacji (np. <code>TS07</code>, <code>W104</code>, <code>PP03</code>) i wpisz go w pasku u góry.</p>' +
        '<p><a class="btn-primary" href="index.html">← Wróć na stronę główną</a></p></section>';
      return;
    }

    rememberCode(data.code);
    document.body.style.setProperty("--accent", data.accent);
    document.body.style.setProperty("--accent-2", data.accent2);
    document.body.style.setProperty("--bg-soft", data.soft);
    document.title = data.code + " · " + data.topic + " — przedmiotyzawodowecos";
    if (navBack) {
      navBack.href = "kursy/" + data.course + ".html#" + data.anchor;
      navBack.textContent = "📋 Wszystkie lekcje: " + data.course_nav;
    }

    let actionsHtml = "";
    if (data.has_zip) {
      actionsHtml += '<a class="btn-zip" href="paczki/' + esc(data.code) + '.zip" download>📦 Pobierz paczkę ' + esc(data.code) + '.zip</a>';
    }
    actionsHtml += '<a class="btn-mini" href="' + esc(data.pres_href) + '">🖥️ Otwórz prezentację (Slajdy)</a>';
    actionsHtml += '<a class="btn-mini" href="kursy/' + esc(data.course) + ".html#" + esc(data.anchor) + '">📚 Cały kurs i prace domowe</a>';
    actionsHtml += '<button type="button" class="btn-mini print-worksheet-btn">🖨️ Drukuj kartę pracy (zadania)</button>';
    actionsHtml += '<button type="button" class="btn-mini print-focus-btn">🖨️ Drukuj lekcję z teorią</button>';

    const tocLinks = [];
    if (data.theory_html) tocLinks.push('<a class="toc-pill" href="javascript:void(0)" data-scroll-to="sec-teoria">📘 Teoria</a>');
    if (data.examples_html) tocLinks.push('<a class="toc-pill" href="javascript:void(0)" data-scroll-to="sec-przyklady">💡 Przykłady ★</a>');
    if (data.glossary_html) tocLinks.push('<a class="toc-pill" href="javascript:void(0)" data-scroll-to="sec-slowniczek">📖 Słowniczek</a>');
    if ((data.starter_files && data.starter_files.length) || (data.snippets && data.snippets.length)) {
      tocLinks.push('<a class="toc-pill" href="javascript:void(0)" data-scroll-to="sec-startery">📂 Startery</a>');
    }
    tocLinks.push('<a class="toc-pill" href="javascript:void(0)" data-scroll-to="sec-cwiczenia">🛠️ Ćwiczenia</a>');
    if (data.grading_html) tocLinks.push('<a class="toc-pill" href="javascript:void(0)" data-scroll-to="sec-oceny">🎯 Oceny 2–5</a>');
    if (data.extra_html) tocLinks.push('<a class="toc-pill" href="javascript:void(0)" data-scroll-to="sec-dodatkowe">🚀 Dodatkowe</a>');
    const tocHtml = tocLinks.length > 1
      ? '<nav class="lesson-toc" aria-label="Sekcje lekcji">' + tocLinks.join("") + "</nav>"
      : "";

    const analogyBox = data.analogy
      ? '<div class="analogy-box">💡 <strong>Analogia na start:</strong> ' + formatInlineSimple(data.analogy) + "</div>"
      : "";

    const theoryBox = data.theory_html
      ? '<section class="textbook-section" id="sec-teoria"><h3>📘 Teoria — Podręcznik lekcji</h3>' + data.theory_html + "</section>"
      : "";

    const examplesBox = data.examples_html
      ? '<section class="examples-section" id="sec-przyklady"><h3>💡 Przykłady z omówieniem</h3><p class="examples-lead">Przykłady oznaczone <strong>★</strong> to trzon 20-minutowego wstępu na lekcji; pozostałe służą jako pogłębienie lub materiał na dodatkowy czas.</p>' + data.examples_html + "</section>"
      : "";

    const glossaryBox = data.glossary_html
      ? '<details class="glossary-box" id="sec-slowniczek"><summary>📖 Słowniczek pojęć użytych na lekcji (kliknij, aby rozwinąć)</summary>' + data.glossary_html + "</details>"
      : "";

    let starterBox = "";
    if (data.starter_files && data.starter_files.length) {
      starterBox =
        '<div class="starter-files-box"><strong>📂 Pliki zawarte w paczce <code>' + esc(data.code) + '.zip</code> (wypakuj przed pracą):</strong><ul>' +
        data.starter_files.map((sf) => "<li><code>" + esc(sf.zip_name) + "</code> — " + esc(sf.desc) + "</li>").join("") +
        "</ul></div>";
    }

    let snippetsBox = "";
    if (data.snippets && data.snippets.length) {
      snippetsBox =
        '<div class="snippets-box"><h4>📋 Kody startowe (tylko do odczytu)</h4>' +
        data.snippets.map((sn) =>
          '<div class="code-wrap"><div class="code-bar"><span>' + esc(sn.title) + " (" + esc(sn.lang) + ')</span><button type="button" class="copy-btn">Kopiuj kod</button></div><pre><code>' + esc(sn.code) + "</code></pre></div>"
        ).join("") +
        "</div>";
    }

    const startersWrap = (starterBox || snippetsBox)
      ? '<section class="starters-section" id="sec-startery">' + starterBox + snippetsBox + "</section>"
      : "";

    const worksheetPrintHeader =
      '<div class="print-worksheet-header">' +
        '<div><strong>Karta pracy · ' + esc(data.code) + "</strong> — " + esc(data.topic) + "</div>" +
        '<div class="print-fields">Imię i nazwisko: ........................................... &nbsp;|&nbsp; Klasa: ............ &nbsp;|&nbsp; Data: ................. &nbsp;|&nbsp; Ocena: .........</div>' +
      "</div>";

    const exercisesBox =
      '<section class="exercises-section" id="sec-cwiczenia">' +
        '<h3>🛠️ Ćwiczenia na ocenę (praca na lekcji)</h3>' +
        data.tasks_html +
      "</section>";

    const gradingBox = data.grading_html
      ? '<section class="grading-section" id="sec-oceny"><h3>🎯 Kryteria oceniania (2 / 3 / 4 / 5)</h3>' + data.grading_html + "</section>"
      : "";

    let outputNote = "";
    if (data.output_files && data.output_files.length) {
      outputNote =
        '<p class="output-files-note">💾 <strong>Pliki, które tworzysz samodzielnie na lekcji:</strong> ' +
        data.output_files.map((o) => "<code>" + esc(o) + "</code>").join(", ") +
        "</p>";
    }

    let navBottom = '<div class="focus-nav">';
    navBottom += data.prev_code
      ? '<a class="btn-secondary" href="#' + esc(data.prev_code) + '" data-switch-code="' + esc(data.prev_code) + '">⬅️ Poprzednia (' + esc(data.prev_code) + ")</a>"
      : "<span></span>";
    navBottom += data.next_code
      ? '<a class="btn-secondary" href="#' + esc(data.next_code) + '" data-switch-code="' + esc(data.next_code) + '">Następna (' + esc(data.next_code) + ") ➡️</a>"
      : "<span></span>";
    navBottom += "</div>";

    mount.innerHTML =
      '<section class="hero keynote-banner">' +
        '<div class="meta-row" style="margin-top:0;margin-bottom:10px;">' +
          '<span class="meta-chip">🔑 Kod: ' + esc(data.code) + "</span>" +
          '<span class="meta-chip">' + esc(data.course_nav) + " · " + esc(data.week) + " (" + data.hours + "h)</span>" +
          (data.key_cke ? '<span class="meta-chip">★ Ważne na CKE (' + esc(data.qualification) + ")</span>" : '<span class="meta-chip">' + esc(data.qualification) + "</span>") +
          (data.work_mode ? '<span class="meta-chip work-mode-chip">' + esc(data.work_mode) + "</span>" : "") +
        "</div>" +
        "<h1>" + esc(data.topic) + "</h1>" +
        "<p>" + esc(data.summary) + "</p>" +
      "</section>" +
      '<article class="week-card print-target">' +
        '<div class="week-body">' +
          '<div class="lesson-actions-bar">' + actionsHtml + "</div>" +
          tocHtml +
          worksheetPrintHeader +
          analogyBox +
          theoryBox +
          examplesBox +
          glossaryBox +
          startersWrap +
          exercisesBox +
          gradingBox +
          (data.extra_html ? '<div class="extra-tasks" id="sec-dodatkowe">' + data.extra_html + "</div>" : "") +
          outputNote +
          navBottom +
        "</div>" +
      "</article>";

    wireCopyButtons(mount);
    mount.querySelectorAll("[data-scroll-to]").forEach((lnk) => {
      lnk.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.getElementById(lnk.getAttribute("data-scroll-to"));
        if (target) {
          if (target.tagName === "DETAILS") target.open = true;
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    const triggerPrint = (worksheetOnly) => {
      document.body.classList.add("print-single");
      if (worksheetOnly) document.body.classList.add("print-worksheet-only");
      const cleanup = () => {
        document.body.classList.remove("print-single");
        document.body.classList.remove("print-worksheet-only");
      };
      window.addEventListener("afterprint", cleanup, { once: true });
      window.print();
      setTimeout(cleanup, 1200);
    };

    const pBtn = mount.querySelector(".print-focus-btn");
    if (pBtn) pBtn.addEventListener("click", () => triggerPrint(false));
    const pwBtn = mount.querySelector(".print-worksheet-btn");
    if (pwBtn) pwBtn.addEventListener("click", () => triggerPrint(true));
    mount.querySelectorAll("[data-switch-code]").forEach((lnk) => {
      lnk.addEventListener("click", (e) => {
        e.preventDefault();
        const c = lnk.getAttribute("data-switch-code");
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, "", "#" + c);
        } else {
          window.location.hash = "#" + c;
        }
        renderFocusLesson(c);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  // 5. Rozwijanie / zwijanie kart na stronach kursów + otwieranie z hasha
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
    if (document.getElementById("focusLessonMount")) {
      renderFocusLesson();
      return;
    }
    const target = resolveHashTarget();
    if (target) focusCard(target);
  }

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

  const searchInput = document.getElementById("searchTasks");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();
      document.querySelectorAll(".week-card").forEach((card) => {
        if (!q) {
          card.classList.remove("hidden-by-filter");
          return;
        }
        const code = (card.getAttribute("data-code") || "").toLowerCase();
        const match = card.textContent.toLowerCase().includes(q) || (code && code.includes(q));
        card.classList.toggle("hidden-by-filter", !match);
        if (match) openCard(card);
      });
    });
  }

  document.querySelectorAll(".week-pill[href^='#']").forEach((pill) => {
    pill.addEventListener("click", () => {
      const targetId = pill.getAttribute("href").slice(1);
      const target = document.getElementById(targetId);
      if (target) openCard(target);
      document.querySelectorAll(".week-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
    });
  });

  document.querySelectorAll(".print-card-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".week-card");
      if (!card) return;
      openCard(card);
      document.querySelectorAll(".week-card.print-target").forEach((el) => el.classList.remove("print-target"));
      card.classList.add("print-target");
      document.body.classList.add("print-single");
      document.body.classList.add("print-worksheet-only");
      const cleanup = () => {
        document.body.classList.remove("print-single");
        document.body.classList.remove("print-worksheet-only");
        card.classList.remove("print-target");
      };
      window.addEventListener("afterprint", cleanup, { once: true });
      window.print();
      setTimeout(cleanup, 1200);
    });
  });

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

  wireCopyButtons(document);
  renderRecentCodes();
  window.addEventListener("hashchange", handleHashOpen);
  handleHashOpen();
})();

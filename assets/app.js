(function () {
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
      document.querySelectorAll(".week-card").forEach((c) => {
        c.classList.remove("collapsed");
        const b = c.querySelector(".week-toggle");
        if (b) b.textContent = "Zwiń ▲";
      });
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
        const match = card.textContent.toLowerCase().includes(q);
        if (card.classList.contains("week-card")) {
          card.classList.toggle("hidden-by-filter", !match);
          if (match) {
            card.classList.remove("collapsed");
            const b = card.querySelector(".week-toggle");
            if (b) b.textContent = "Zwiń ▲";
          }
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
      if (target && target.classList.contains("collapsed")) {
        target.classList.remove("collapsed");
        const b = target.querySelector(".week-toggle");
        if (b) b.textContent = "Zwiń ▲";
      }
      document.querySelectorAll(".week-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
    });
  });

  // Copy code buttons
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const wrap = btn.closest(".code-wrap");
      const codeEl = wrap ? wrap.querySelector("pre code") : null;
      if (!codeEl) return;
      const text = codeEl.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          btn.textContent = "Skopiowano!";
          setTimeout(() => { btn.textContent = "Kopiuj"; }, 1400);
        });
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); btn.textContent = "Skopiowano!"; } catch (_) {}
        document.body.removeChild(ta);
        setTimeout(() => { btn.textContent = "Kopiuj"; }, 1400);
      }
    });
  });
})();

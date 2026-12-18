(() => {
  "use strict";

  const THEME_KEY = "sparkquote-theme";
  const rootEl = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const themeIcon = themeBtn.querySelector(".theme-toggle-icon");
  const themeLabel = themeBtn.querySelector(".theme-toggle-label");

  const quoteForm = document.getElementById("quote-form");
  const quoteText = document.getElementById("quote-text");
  const quoteAuthor = document.getElementById("quote-author");
  const copyBtn = document.getElementById("copy-btn");
  const shareBtn = document.getElementById("share-btn");

  let copyTimer = null;

  function applyTheme(theme) {
    const isDark = theme === "dark";
    rootEl.setAttribute("data-theme", isDark ? "dark" : "light");
    themeBtn.setAttribute("aria-pressed", String(isDark));
    themeBtn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    themeIcon.textContent = isDark ? "☀" : "☾";
    themeLabel.textContent = isDark ? "Light" : "Dark";
  }

  function initTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      applyTheme(saved === "light" ? "light" : "dark");
    } catch {
      applyTheme("dark");
    }
  }

  themeBtn.addEventListener("click", () => {
    const next = rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Ignore storage failures
    }
  });

  function getFormattedQuote() {
    const text = quoteText.textContent.trim();
    const author = quoteAuthor.textContent.trim();
    return author ? `${text} ${author}` : text;
  }

  function showCopyFeedback(label) {
    copyBtn.textContent = label;
    if (copyTimer !== null) {
      window.clearTimeout(copyTimer);
    }
    copyTimer = window.setTimeout(() => {
      copyBtn.textContent = "Copy Quote";
      copyTimer = null;
    }, 2000);
  }

  async function copyQuote() {
    if (copyBtn.disabled) {
      return;
    }
    if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
      showCopyFeedback("Unavailable");
      return;
    }
    try {
      await navigator.clipboard.writeText(getFormattedQuote());
      showCopyFeedback("Copied!");
    } catch {
      showCopyFeedback("Copy failed");
    }
  }

  copyBtn.addEventListener("click", copyQuote);

  shareBtn.addEventListener("click", () => {
    if (shareBtn.disabled) {
      return;
    }
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(getFormattedQuote())}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });

  // Keyboard shortcuts: R for New Quote, C for Copy Quote
  document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }
    const tag = event.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
      return;
    }
    const key = event.key.toLowerCase();
    if (key === "r") {
      quoteForm.submit();
    } else if (key === "c") {
      copyQuote();
    }
  });

  initTheme();
})();

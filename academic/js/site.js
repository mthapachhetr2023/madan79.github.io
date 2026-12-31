(function () {
  const root = document.documentElement;
  const stored = localStorage.getItem("theme");
  const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  const theme = stored || preferred;
  root.setAttribute("data-theme", theme);

  const themeBtn = document.querySelector("[data-theme-toggle]");
  if (themeBtn) {
    const sync = () => {
      const current = root.getAttribute("data-theme");
      themeBtn.setAttribute("aria-pressed", current === "dark" ? "true" : "false");
      themeBtn.textContent = current === "dark" ? "Light" : "Dark";
    };
    sync();
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      sync();
    });
  }

  const menuBtn = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("[data-nav]");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  const dialog = document.querySelector("[data-cite-dialog]");
  const bib = document.querySelector("[data-cite-bibtex]");
  const copyBtn = document.querySelector("[data-cite-copy]");
  const closeBtn = document.querySelector("[data-cite-close]");

  function openCite(text) {
    if (!dialog || !bib) return;
    bib.textContent = text;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }

  document.querySelectorAll("[data-cite]").forEach((btn) => {
    btn.addEventListener("click", () => openCite(btn.getAttribute("data-cite") || ""));
  });

  if (copyBtn && bib) {
    copyBtn.addEventListener("click", async () => {
      const text = bib.textContent || "";
      try {
        await navigator.clipboard.writeText(text);
        copyBtn.textContent = "Copied";
        setTimeout(() => { copyBtn.textContent = "Copy APA"; }, 1500);
      } catch (err) {
        const range = document.createRange();
        range.selectNodeContents(bib);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        copyBtn.textContent = "Select and copy";
      }
    });
  }

  if (closeBtn && dialog) {
    closeBtn.addEventListener("click", () => dialog.close());
  }

  const langButtons = document.querySelectorAll("[data-write-lang]");
  if (langButtons.length) {
    const storedLang = localStorage.getItem("writing-lang") || "original";
    const applyLang = (mode) => {
      document.querySelectorAll("[data-original]").forEach((el) => {
        el.hidden = mode === "en";
      });
      document.querySelectorAll("[data-translation]").forEach((el) => {
        el.hidden = mode === "original";
      });
      langButtons.forEach((btn) => {
        btn.setAttribute("aria-pressed", btn.getAttribute("data-write-lang") === mode ? "true" : "false");
      });
      localStorage.setItem("writing-lang", mode);
    };
    langButtons.forEach((btn) => {
      btn.addEventListener("click", () => applyLang(btn.getAttribute("data-write-lang") || "original"));
    });
    applyLang(storedLang);
  }
})();

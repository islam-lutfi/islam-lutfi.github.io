(function () {
  const STORAGE_KEY = "islam_portfolio_lang";
  const htmlEl = document.documentElement;
  const toggleBtn = document.getElementById("lang-toggle");

  function applyLanguage(lang) {
    const safeLang = lang === "en" ? "en" : "ar";
    htmlEl.setAttribute("lang", safeLang);
    htmlEl.setAttribute("dir", safeLang === "ar" ? "rtl" : "ltr");
    localStorage.setItem(STORAGE_KEY, safeLang);

    if (toggleBtn) {
      toggleBtn.textContent = safeLang === "ar" ? "English" : "العربية";
    }
  }

  const savedLang = localStorage.getItem(STORAGE_KEY) || "ar";
  applyLanguage(savedLang);

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      const current = htmlEl.getAttribute("lang");
      applyLanguage(current === "ar" ? "en" : "ar");
    });
  }
})();
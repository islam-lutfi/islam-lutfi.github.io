(function () {
  const STORAGE_KEY = 'portfolio_lang';
  const htmlEl = document.documentElement;
  const toggleBtn = document.getElementById('langBtn') || document.querySelector('.lang-btn');

  function applyLanguage(lang) {
    const isEn = lang === 'en';
    const nextLang = isEn ? 'en' : 'ar';

    htmlEl.setAttribute('lang', nextLang);
    htmlEl.setAttribute('dir', isEn ? 'ltr' : 'rtl');

    if (toggleBtn) {
      toggleBtn.textContent = isEn ? 'عربي' : 'English';
    }

    try {
      localStorage.setItem(STORAGE_KEY, nextLang);
    } catch (e) {
      // تجاهل أخطاء التخزين المحلي في حال عدم توفره
    }
  }

  let initialLang = 'en';
  try {
    const savedLang = localStorage.getItem(STORAGE_KEY);
    if (savedLang === 'en' || savedLang === 'ar') {
      initialLang = savedLang;
    } else if (htmlEl.getAttribute('lang') === 'ar') {
      initialLang = 'en';
    }
  } catch (e) {
    initialLang = 'en';
  }

  applyLanguage(initialLang);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      const currentLang = htmlEl.getAttribute('lang') === 'en' ? 'en' : 'ar';
      applyLanguage(currentLang === 'en' ? 'ar' : 'en');
    });
  }
})();

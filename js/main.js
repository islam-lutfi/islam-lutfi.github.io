/* ==========================================================================
   Main Site Script — Islam Lutfi Portfolio
   Default Language: English ("en") | Signature: ȊＳᴸǟₘ ℓᵤⱡẜℑ
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'islam_portfolio_lang';
  const DEFAULT_LANG = 'en';
  const htmlEl = document.documentElement;
  const toggleBtn =
    document.getElementById('lang-toggle') ||
    document.getElementById('langBtn') ||
    document.querySelector('.lang-btn');

  const translations = {
    en: {
      cv_heading: 'Curriculum Vitae',
      cv_en_title: 'English CV (ATS)',
      cv_en_desc: 'Single-column resume in English',
      cv_ar_title: 'Arabic CV (ATS)',
      cv_ar_desc: 'Single-column resume in Arabic',
      btn_read: 'Read',
      btn_download: 'Download'
    },
    ar: {
      cv_heading: 'السيرة الذاتية',
      cv_en_title: 'السيرة الذاتية الإنجليزية (ATS)',
      cv_en_desc: 'نسخة بعمود واحد باللغة الإنجليزية',
      cv_ar_title: 'السيرة الذاتية العربية (ATS)',
      cv_ar_desc: 'نسخة بعمود واحد باللغة العربية',
      btn_read: 'قراءة',
      btn_download: 'تحميل'
    }
  };

  function translateElements(lang) {
    const dict = translations[lang] || translations[DEFAULT_LANG];
    const nodes = document.querySelectorAll('[data-i18n]');

    nodes.forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });
  }

  function configureCvLinks() {
    const readLinks = document.querySelectorAll('a.btn-read[href$=".pdf"], a[data-cv-action="read"]');
    readLinks.forEach(function (link) {
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
      link.removeAttribute('download');
    });

    const downloadLinks = document.querySelectorAll('a.btn-download[href$=".pdf"], a[data-cv-action="download"]');
    downloadLinks.forEach(function (link) {
      const href = link.getAttribute('href') || '';
      const fileName = href.split('/').pop() || 'Islam_Lutfi_CV.pdf';
      link.setAttribute('download', fileName);
      link.removeAttribute('target');
    });
  }

  function applyLanguage(lang) {
    const safeLang = lang === 'ar' ? 'ar' : 'en';
    const isAr = safeLang === 'ar';

    htmlEl.setAttribute('lang', safeLang);
    htmlEl.setAttribute('dir', isAr ? 'rtl' : 'ltr');

    try {
      localStorage.setItem(STORAGE_KEY, safeLang);
    } catch (err) {
      // تجاهل أخطاء التخزين المحلي إن وجدت
    }

    if (toggleBtn) {
      toggleBtn.textContent = isAr ? 'English' : 'العربية';
      toggleBtn.setAttribute('aria-label', isAr ? 'Switch language to English' : 'تبديل اللغة إلى العربية');
    }

    translateElements(safeLang);
  }

  function getInitialLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'ar') {
        return saved;
      }
    } catch (err) {
      // الرجوع إلى اللغة الافتراضية
    }
    return DEFAULT_LANG;
  }

  function initNavigation() {
    const navToggle =
      document.querySelector('[data-nav-toggle]') ||
      document.querySelector('.nav-toggle') ||
      document.querySelector('.hamburger');
    const navMenu =
      document.querySelector('[data-nav-menu]') ||
      document.querySelector('.nav-menu') ||
      document.querySelector('nav ul');

    if (navToggle && navMenu) {
      navToggle.addEventListener('click', function () {
        const isOpen = navMenu.classList.toggle('is-open');
        navMenu.classList.toggle('active', isOpen);
        navToggle.setAttribute('aria-expanded', String(isOpen));
      });

      document.addEventListener('click', function (event) {
        const target = event.target;
        if (!(target instanceof Node)) return;
        if (!navMenu.contains(target) && !navToggle.contains(target)) {
          navMenu.classList.remove('is-open', 'active');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      });

      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
          navMenu.classList.remove('is-open', 'active');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      });
    }

    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(function (anchor) {
      anchor.addEventListener('click', function (event) {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;

        const targetEl = document.querySelector(href);
        if (targetEl) {
          event.preventDefault();
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          if (navMenu) {
            navMenu.classList.remove('is-open', 'active');
          }
          if (navToggle) {
            navToggle.setAttribute('aria-expanded', 'false');
          }
        }
      });
    });
  }

  function initYear() {
    const yearEls = document.querySelectorAll('[data-year]');
    const currentYear = String(new Date().getFullYear());
    yearEls.forEach(function (el) {
      el.textContent = currentYear;
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    configureCvLinks();
    initNavigation();
    initYear();
    applyLanguage(getInitialLanguage());

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        const currentLang = htmlEl.getAttribute('lang') === 'ar' ? 'ar' : 'en';
        applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
      });
    }
  });
})();

/* TUGO.DEV V15 — screen-reader announcements and accessibility utilities.
 * Chains setLang (never replaces it) and announces language switches through
 * a visually-hidden live region. The carousel has no user-facing pause control
 * (it pauses implicitly on hover/focus/dialog), so only language is announced.
 */
(() => {
  'use strict';
  const region = document.getElementById('live-region');
  const cvPaths = {
    en: 'assets/Tuguldur_CV_EN.pdf',
    mn: 'assets/CV_Tuguldur_MN.pdf'
  };
  const cvLinks = document.querySelectorAll('.nav-cv, .hero-actions .action-secondary, .contact-cv');
  const yearMetric = document.querySelector('.metric-tile[data-i18n-aria="aria_metric_years"]');
  const yearText = '2019 - 2021';
  let announced = null;

  function updateLanguage(lang) {
    const selected = lang === 'mn' ? 'mn' : 'en';
    cvLinks.forEach((link) => { link.href = cvPaths[selected]; });
    document.querySelectorAll('.impact-story .glass-status, .metric-tile[data-i18n-aria="aria_metric_years"] b').forEach((date) => {
      date.textContent = yearText;
    });
    document.querySelectorAll('.impact-story[data-tip], .impact-story[data-tip-mn]').forEach((story) => {
      for (const key of ['tip', 'tipMn']) {
        if (story.dataset[key]) story.dataset[key] = story.dataset[key].replace(/2019\s*[-–—]\s*(?:21|2021)/g, yearText);
      }
    });
    if (yearMetric) {
      yearMetric.setAttribute('aria-label', selected === 'mn' ? '2019 - 2021 нийгмийн ажил' : '2019 - 2021 Community service');
    }
  }

  const original = setLang;
  setLang = function (lang) {
    original(lang);
    updateLanguage(language);
    if (!region || announced === language) return;
    announced = language;
    region.textContent = language === 'mn' ? 'Хэл: Монгол' : 'Language: English';
  };
  updateLanguage(language);

  const marquee = document.getElementById('marquee');
  if (marquee) {
    marquee.setAttribute('role', 'region');
    const duplicate = marquee.querySelector('.marquee-set:nth-child(2)');
    if (duplicate) {
      duplicate.setAttribute('aria-hidden', 'true');
      duplicate.querySelectorAll('a, button, [tabindex]').forEach((item) => {
        item.setAttribute('tabindex', '-1');
      });
    }
  }

  // main.js adds these reveal targets after its initial observer is created.
  if ('IntersectionObserver' in window && document.documentElement.classList.contains('js-animate')) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
    document.querySelectorAll('.reveal:not(.visible)').forEach((element) => observer.observe(element));
  }
})();

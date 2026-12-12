/* TUGO.DEV V15 — screen-reader announcements and accessibility utilities.
 * Chains setLang (never replaces it) and announces language switches through
 * a visually-hidden live region. The carousel has no user-facing pause control
 * (it pauses implicitly on hover/focus/dialog), so only language is announced.
 */
(() => {
  'use strict';
  const region = document.getElementById('live-region');
  if (!region) return;
  const messages = { en: 'Language: English', mn: 'Хэл: Монгол' };
  let announced = null;
  const original = setLang;
  setLang = function (lang) {
    original(lang);
    if (announced === language) return;
    announced = language;
    region.textContent = messages[language] || messages.en;
  };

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

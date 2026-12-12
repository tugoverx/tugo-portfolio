/* TUGO.DEV V15 — screen-reader announcements for dynamic state changes.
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
})();
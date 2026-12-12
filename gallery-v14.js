/* TUGO.DEV V14 — single-instance, seamless looping document rail.
 * No cloned documents: recycle original DOM nodes and compensate the translation
 * by precisely the removed card width plus gap for a visually seamless wrap.
 */
(() => {
  'use strict';
  const gallery = document.getElementById('documents-carousel');
  const viewport = gallery?.querySelector('.documents-carousel-viewport');
  const track = document.getElementById('documents-carousel-track');
  const set = track?.querySelector('.document-single-set');
  if (!gallery || !viewport || !track || !set) return;
  const cards = [...set.children].filter((el) => el.matches('.carousel-document'));
  if (cards.length < 2 || new Set(cards.map((el) => el.dataset.openDoc)).size !== cards.length) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const dialog = document.getElementById('document-modal');
  let visible = false;
  let pausedForHover = false;
  let pausedForFocus = false;
  let pressed = false;
  let offset = 0;
  let lastTime = 0;
  let raf = 0;
  const speed = 36; // px/second: readable while browsing, smoothly continuous.
  const gap = () => parseFloat(getComputedStyle(set).columnGap) || 0;
  const shouldPause = () => reduced.matches || !visible || document.hidden || pausedForHover || pausedForFocus || pressed || !!dialog?.open;
  const paint = () => { track.style.transform = `translate3d(${-offset.toFixed(3)}px,0,0)`; };
  function frame(now) {
    raf = requestAnimationFrame(frame);
    const dt = lastTime ? Math.min(55, now - lastTime) : 0;
    lastTime = now;
    if (shouldPause()) return;
    offset += speed * dt / 1000;
    let safeguard = 0;
    let first = set.firstElementChild;
    while (first && safeguard++ < cards.length) {
      const distance = first.getBoundingClientRect().width + gap();
      if (!(distance > 0) || offset < distance) break;
      offset -= distance;
      set.appendChild(first);
      first = set.firstElementChild;
    }
    paint();
  }
  const stop = () => {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
    lastTime = 0;
  };
  const start = () => {
    if (!raf && !reduced.matches) raf = requestAnimationFrame(frame);
  };
  function setHover() { pausedForHover = !!set.querySelector('.carousel-document:hover'); }
  for (const card of cards) {
    card.addEventListener('pointerenter', () => { pausedForHover = true; });
    card.addEventListener('pointerleave', () => { requestAnimationFrame(setHover); });
    card.addEventListener('focus', () => { pausedForFocus = true; });
    card.addEventListener('blur', () => { pausedForFocus = set.contains(document.activeElement); });
  }
  viewport.addEventListener('pointerleave', () => { pausedForHover = false; });
  viewport.addEventListener('focusout', () => { queueMicrotask(() => { pausedForFocus = set.contains(document.activeElement); }); });
  // Mobile readers can hold their finger to pause the rail before selecting a card.
  viewport.addEventListener('pointerdown', (event) => { if (event.pointerType !== 'mouse') pressed = true; }, { passive: true });
  window.addEventListener('pointerup', () => { pressed = false; }, { passive: true });
  window.addEventListener('pointercancel', () => { pressed = false; }, { passive: true });
  window.addEventListener('blur', () => { pressed = false; });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => { visible = entries[0]?.isIntersecting || false; lastTime = 0; }, { threshold: 0.02 });
    io.observe(gallery);
  } else visible = true;
  reduced.addEventListener?.('change', () => {
    offset = 0;
    lastTime = 0;
    paint();
    if (reduced.matches) stop();
    else start();
  });
  window.addEventListener('resize', () => { offset = 0; lastTime = 0; paint(); }, { passive: true });
  // Preserve document button focus/modal listeners while moving these exact nodes.
  paint();
  start();
  window.addEventListener('pagehide', stop, { once: true });
})();

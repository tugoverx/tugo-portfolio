/* TUGO.DEV V12 / glass nav and archive enhancement.
   The entire archive auto-scrolls via CSS, duplicated twice for a mathematically seamless loop.
   Controls are document buttons; hovering/focusing the rail freezes the animation in-place. */
(() => {
  'use strict';
  const nav=document.querySelector('.site-nav');
  if (nav){
    let ticking=false;
    const update=()=>{ ticking=false; nav.classList.toggle('v12-scrolled',window.scrollY>80); };
    const queue=()=>{if(!ticking){ticking=true;requestAnimationFrame(update)}};
    window.addEventListener('scroll',queue,{passive:true});
    update();
  }
  const carousel=document.querySelector('#documents-carousel');
  if(!carousel)return;
  const track=carousel.querySelector('.documents-carousel-track');
  if(!track)return;
  // V11 binds click handlers only to elements present at parse time. All V12 items
  // are pre-rendered before main.js executes, so original modal logic is retained.
  // Allow animation to resume after the mouse leaves, without resetting its progress.
  // aria-hidden cloned cards are intentionally excluded from the tab order while
  // remaining mouse-clickable, as in the user's infinite-logo slider reference.
  carousel.addEventListener('mouseenter',()=>carousel.classList.add('glass-hovered'));
  carousel.addEventListener('mouseleave',()=>carousel.classList.remove('glass-hovered'));
})();

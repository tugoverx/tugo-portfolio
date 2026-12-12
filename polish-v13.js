/* V13 targeted fixes. No dependencies; preserves V12 behavior elsewhere. */
(() => {
 'use strict';
 // Status translation, including all five badges instead of only Liquid Chrome.
 const statuses=[...document.querySelectorAll('.project-status[data-status]')];
 function localizeStatuses(){
   const isMn=document.documentElement.lang==='mn';
   for(const badge of statuses){
     const label=badge.querySelector('.status-label');
     if(!label)continue;
     const status=label.dataset.statusKind;
     label.textContent=status==='live'?(isMn?'ҮЙЛЧИЛГЭЭНД':'LIVE'):(isMn?'НИЙТЛЭГДСЭН':'PUBLISHED');
     badge.setAttribute('aria-label',label.textContent);
   }
 }
 localizeStatuses();
 // Existing language-switch handlers run synchronously. Listen after them in a microtask,
 // so this also works when a user switches EN/MN repeatedly.
 document.querySelectorAll('[data-lang]').forEach(btn => btn.addEventListener('click',()=>queueMicrotask(()=>{localizeStatuses();fitQuote();})));

 // Quote: fit on one line at desktop widths and scale down slightly if needed.
 const quote=document.querySelector('.one-line-quote');
 function fitQuote(){
   if(!quote)return;
   quote.style.fontSize=''; quote.style.whiteSpace='nowrap';
   const base=parseFloat(getComputedStyle(quote).fontSize)||38;
   let size=base;
   const min=window.innerWidth<550?12:20;
   while(size>min && quote.scrollWidth>quote.clientWidth+1){size-=1;quote.style.fontSize=size+'px';}
   if(quote.scrollWidth>quote.clientWidth+1 && window.innerWidth<380){
     quote.style.whiteSpace='normal';quote.style.fontSize='17px';
   }
 }
 fitQuote();
 window.addEventListener('resize',fitQuote,{passive:true});
 if(document.fonts?.ready) document.fonts.ready.then(fitQuote).catch(()=>{});

 // Archive scrolling is implemented by gallery-v14.js using five unique nodes.
})();

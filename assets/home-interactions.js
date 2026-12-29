/* Home-only enhancements. No APIs, account records, remote calls or hidden content. */
(() => {
 const gallery = document.getElementById('projectGallery');
 const controls = document.querySelector('[data-gallery-controls]');
 const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
 if (gallery && controls) {
   const cards = Array.from(gallery.querySelectorAll('.mproject'));
   const prev = controls.querySelector('[data-gallery-prev]');
   const next = controls.querySelector('[data-gallery-next]');
   const status = controls.querySelector('[data-gallery-status]');
   const max = () => Math.max(0, gallery.scrollWidth - gallery.clientWidth);
   const starts = () => cards.map(c => c.getBoundingClientRect().left - cards[0].getBoundingClientRect().left);
   const current = () => starts().reduce((i, x, j, a) => Math.abs(gallery.scrollLeft-x)<Math.abs(gallery.scrollLeft-a[i])?j:i,0);
   function sync() {
     const left = gallery.scrollLeft;
     prev.setAttribute('aria-disabled', String(left <= 2));
     next.setAttribute('aria-disabled', String(left >= max()-2));
     const first = current();
     const count = cards.filter(c => {const r=c.getBoundingClientRect(), g=gallery.getBoundingClientRect();return r.left>=g.left-3 && r.right<=g.right+3}).length;
     const label = (first+1) + (count>1 ? '–'+Math.min(cards.length, first+count) : '') + ' / '+cards.length;
     if (status.textContent !== label) status.textContent = label;
   }
   function move(dir) {
     if (dir<0 && gallery.scrollLeft<=2 || dir>0 && gallery.scrollLeft>=max()-2) return;
     const a=starts(), target=Math.max(0,Math.min(cards.length-1,current()+dir));
     const left=Math.min(max(),a[target]);
     if (gallery.scrollTo) gallery.scrollTo({left,behavior:reduce&&reduce.matches?'auto':'smooth'});
     else gallery.scrollLeft=left;
   }
   if (cards.length && prev && next && status) {
     controls.hidden=false;
     prev.addEventListener('click',()=>move(-1));
     next.addEventListener('click',()=>move(1));
     gallery.addEventListener('scroll',sync,{passive:true});
     window.addEventListener('resize',sync,{passive:true});
     sync();
   }
 }
 if (!('IntersectionObserver' in window) || reduce && reduce.matches) return;
 const reveal = document.querySelectorAll('#services .mscard, .tvSpot, #courses, #software, #selected-projects .galleryToolbar, #maintenance, #customer-feedback');
 const observer = new IntersectionObserver(entries => {
   for (const e of entries) if (e.isIntersecting) {
     observer.unobserve(e.target);
     if (!reduce || !reduce.matches) e.target.classList.add('homeRevealOnce');
   }
 }, {threshold:0.12});
 for (const el of reveal) {
   // Elements in the initial viewport never animate; nothing is hidden before scrolling.
   if (el.getBoundingClientRect().top > window.innerHeight+8) observer.observe(el);
 }
})();

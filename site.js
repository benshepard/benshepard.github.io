const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
}

/* Keep the image in view briefly as the page scrolls, with a soft pan/scale and title fade. */
(()=>{
 const covers=[...document.querySelectorAll('.scroll-cover')];
 if(!covers.length||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 let pending=false;
 function update(){
  pending=false;
  for(const cover of covers){
   const stage=cover.querySelector('.scroll-cover-stage');
   if(!stage)continue;
   const rect=cover.getBoundingClientRect();
   const stickyTop=parseFloat(getComputedStyle(stage).top)||0;
   const room=Math.max(1,rect.height-stage.offsetHeight);
   const progress=Math.min(1,Math.max(0,(stickyTop-rect.top)/room));
   cover.dataset.coverProgress=String(Math.round(progress*100));
   cover.style.setProperty('--cover-drift',(progress*30).toFixed(1)+'px');
   cover.style.setProperty('--cover-scale',(1+progress*.07).toFixed(3));
   cover.style.setProperty('--cover-title-opacity',String(Math.max(.15,1-progress*.85).toFixed(3)));
   cover.style.setProperty('--cover-title-drift',(-progress*28).toFixed(1)+'px');
  }
 }
 function request(){if(!pending){pending=true;requestAnimationFrame(update)}}
 addEventListener('scroll',request,{passive:true});
 addEventListener('resize',request,{passive:true});
 update();
})();

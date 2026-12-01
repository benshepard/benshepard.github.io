const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))})}const search=document.querySelector('#resource-search'),filter=document.querySelector('#resource-filter');function filterResources(){let q=(search?.value||'').toLowerCase().trim(),cat=filter?.value||'all';let shown=0;document.querySelectorAll('.resource').forEach(r=>{let match=(cat==='all'||r.dataset.category===cat)&&r.textContent.toLowerCase().includes(q);r.hidden=!match;if(match)shown++});let count=document.querySelector('#resource-count');if(count)count.textContent=`${shown} resources shown`;}search?.addEventListener('input',filterResources);filter?.addEventListener('change',filterResources);const form=document.querySelector('#contact-form');form?.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const data=new FormData(form);const to='REPLACE_WITH_YOUR_EMAIL@example.com';let subject=encodeURIComponent('Flight instruction inquiry — '+data.get('interest'));let body=encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nTraining interest: ${data.get('interest')}\n\n${data.get('message')}`);if(to.includes('REPLACE_WITH')){document.querySelector('#form-status').textContent='Contact delivery is not configured yet. Before publishing, replace the placeholder email in assets/site.js with your real inbox or connect a hosted form service.';return;}window.location.href=`mailto:${to}?subject=${subject}&body=${body}`;document.querySelector('#form-status').textContent='Your email app should open with the prepared message. Please send it there to complete your inquiry.';});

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

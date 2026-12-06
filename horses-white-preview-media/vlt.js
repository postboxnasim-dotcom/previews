(()=>{
/* Volcanic Landscape premium templates: Mist, Basalt, Trail.
   Layout only. Booking rail, calendar, mobile dock and footer are never moved or edited. */
const theme=document.documentElement.dataset.vlTheme;if(!theme)return;
const page=document.querySelector('.tb-page'),head=page&&page.querySelector('.cl-head'),main=page&&page.querySelector('.cl-main');if(!page||!head||!main)return;
const M='/horses-white-preview-media/';
const nq=matchMedia('(max-width:900px)'),narrow=nq.matches;if(theme==='trail')nq.addEventListener('change',()=>location.reload());
const pauseBtn=v=>{const b=document.createElement('button');b.type='button';b.className='vlt-pause';
 const set=()=>{const on=!v.paused;b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+(on?'<path d="M8 5h3v14H8zM14 5h3v14h-3z"/>':'<path d="M8 5v14l11-7z"/>')+'</svg>';b.setAttribute('aria-label',on?'Pause video':'Play video')};
 b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();v.paused?v.play():v.pause()});
 v.addEventListener('play',set);v.addEventListener('pause',set);
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){v.removeAttribute('autoplay');v.pause()}
 set();return b};
const pic=(name,alt)=>`<picture><source media="(max-width:900px)" srcset="${M}${name}-m.webp"><img src="${M}${name}.webp" alt="${alt}" fetchpriority="high" decoding="async"></picture>`;
const hero=document.createElement('section');hero.className='vlt-hero';
if(theme==='mist'){
 hero.innerHTML=pic('vlt-mist-hero','Riders on Icelandic horses on a volcanic trail under a grey sky')+'<div class="vlt-fog" aria-hidden="true"></div><div class="vlt-hero-in"></div>';
 hero.querySelector('.vlt-hero-in').append(head);
}else if(theme==='basalt'){
 hero.innerHTML='<div class="vlt-b-photo">'+pic('vlt-basalt-hero','Two riders with arms raised in front of red lava rock')+'</div><div class="vlt-b-panel"><div class="vlt-hero-in"></div></div>';
 const inner=hero.querySelector('.vlt-hero-in');inner.append(head);
 const sum=main.querySelector('.cl-sum');if(sum){const s=document.createElement('p');s.className='vlt-b-sum';s.textContent=sum.textContent;inner.append(s)}
 const facts=document.createElement('ul');facts.className='vlt-b-facts';facts.innerHTML='<li><b>About 2 hours</b><span>incl. riding introduction</span></li><li><b>Small group</b><span>guided trail ride</span></li><li><b>Almannadalsgata 13</b><span>meet at the stables</span></li>';inner.append(facts);
}else if(theme==='trail'&&!narrow&&!document.documentElement.hasAttribute('data-vl-nohero')){
 hero.innerHTML='<img class="vlt-poster" src="'+M+'vlt-trail-poster.webp" alt="" fetchpriority="high" decoding="async"><video class="vlt-vid" muted loop playsinline preload="none" poster="'+M+'vlt-trail-poster.webp" aria-label="Riders on Icelandic horses in the lava landscape"></video><div class="vlt-shade" aria-hidden="true"></div><div class="vlt-hero-in"></div>';
 hero.querySelector('.vlt-hero-in').append(head);
 hero.append(pauseBtn(hero.querySelector('video')));
 {const hv=hero.querySelector('video');const startVid=()=>{if(hv.src)return;hv.src=M+'vlt-trail-hero.mp4';if(!matchMedia('(prefers-reduced-motion:reduce)').matches)hv.play().catch(()=>{})};
  const later=()=>setTimeout(()=>('requestIdleCallback' in window?requestIdleCallback(startVid,{timeout:2000}):startVid()),3500);
  if(document.readyState==='complete')later();else addEventListener('load',later,{once:true});
  ['pointerdown','touchstart','keydown','scroll'].forEach(e=>addEventListener(e,startVid,{once:true,passive:true}));
  hv.addEventListener('playing',()=>hero.classList.add('vlt-vid-on'),{once:true})}
}
if(hero.firstChild)page.prepend(hero);
if(theme==='trail'){const f=document.querySelector('video.sv-hero-film');if(f){Object.defineProperty(f,'src',{configurable:true,get(){return ''},set(){}});f.play=()=>Promise.resolve();f.preload='none';f.querySelectorAll('source').forEach(s=>s.remove())}}
{const mapEl=document.getElementById('tb-map');const need=[M+'e04acc464fe3c8.js',M+'vl-map.js'];let done=false;
 let ready;const load=()=>{if(done)return ready;done=true;ready=new Promise(res=>{const add=i=>{if(i>=need.length)return res();const sc=document.createElement('script');sc.src=need[i];sc.onload=()=>add(i+1);sc.onerror=()=>res();document.body.append(sc)};add(0)});return ready};window.vltMap=load;
 if(mapEl&&'IntersectionObserver' in window){const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();load()}},{rootMargin:'900px 0px'});io.observe(mapEl.closest('#itinerary')||mapEl)}else load()}


if(theme==='trail'){
 /* The ride in four stages, built from the verified itinerary; each card opens its stop on the map */
 const steps=[...document.querySelectorAll('#itinerary .tb-it')];
 const pre=main.querySelector('.vlt-stages');
 if(pre){pre.querySelectorAll('ol>li>button').forEach((btn,i)=>{const s=steps[i];if(s)btn.addEventListener('click',()=>{document.getElementById('itinerary').scrollIntoView({behavior:'smooth',block:'start'});Promise.resolve(window.vltMap&&window.vltMap()).then(()=>{const b=s.querySelector('.tb-it-h');if(!s.classList.contains('open'))b.click()})})})}
 else{
 const strip=document.createElement('section');strip.className='vlt-stages';strip.setAttribute('aria-label','The ride in four stages');
 strip.innerHTML='<div class="vlt-stages-h"><span class="tb-eyebrow">The ride, stage by stage</span><h2>From the stables into the lava, and back.</h2></div><ol></ol>';
 const ol=strip.querySelector('ol');
 steps.forEach((s,i)=>{const k=s.querySelector('.tb-it-t small')?.textContent||'',t=s.querySelector('.tb-it-t b')?.textContent||'',d=s.querySelector('.tb-it-b p')?.textContent||'';
  const li=document.createElement('li');li.innerHTML=`<button type="button"><img src="${M}vlt-stage-${i+1}.webp" alt="" loading="lazy" decoding="async"><span class="vlt-n">${i+1}</span><small>${k}</small><b>${t}</b><span class="vlt-d">${d}</span></button>`;
  li.querySelector('button').addEventListener('click',()=>{document.getElementById('itinerary').scrollIntoView({behavior:'smooth',block:'start'});Promise.resolve(window.vltMap&&window.vltMap()).then(()=>{const b=s.querySelector('.tb-it-h');if(!s.classList.contains('open'))b.click()})});ol.append(li)});
 const tabs=main.querySelector('.cl-tabs');(tabs||main.firstElementChild).before(strip);
 }
 /* Itinerary straight after the overview */
 
}
if(theme==='basalt'){
 main.querySelectorAll(':scope>section.tb-sec, :scope>.cl-itin, :scope>section.tb-reviews').forEach((s,i)=>s.dataset.vltN=String(i+1).padStart(2,'0'));
}
{const rows=[...main.querySelectorAll(':scope>section')];const hl=rows.find(r=>/^\s*Highlights/.test(r.querySelector('h2,h3')?.textContent||'')),fd=rows.find(r=>/^\s*Full description/.test(r.querySelector('h2,h3')?.textContent||''));if(hl&&fd)hl.before(fd)}
const list=document.querySelector('#itinerary .tb-itin-list');
if(list){const line=document.createElement('span');line.className='vlt-iline';line.setAttribute('aria-hidden','true');list.prepend(line);
 const draw=()=>{const mk=[...list.querySelectorAll(':scope>.tb-it .tb-it-mk')];if(mk.length<2)return;const L=list.getBoundingClientRect(),a=mk[0].getBoundingClientRect(),z=mk[mk.length-1].getBoundingClientRect();
  line.style.left=(a.left-L.left+a.width/2-1)+'px';line.style.top=(a.top-L.top+a.height/2)+'px';line.style.height=Math.max(0,z.top-a.top)+'px'};
 new ResizeObserver(draw).observe(list);list.addEventListener('transitionend',draw);addEventListener('resize',draw);setTimeout(draw,300)}
document.documentElement.classList.add('vlt-ready');
})();

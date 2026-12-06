(()=>{
/* Volcanic Landscape premium templates: Mist, Basalt, Trail.
   Layout only. Booking rail, calendar, mobile dock and footer are never moved or edited. */
const theme=document.documentElement.dataset.vlTheme;if(!theme)return;
const page=document.querySelector('.tb-page'),head=page&&page.querySelector('.cl-head'),main=page&&page.querySelector('.cl-main');if(!page||!head||!main)return;
const M='/horses-white-preview-media/';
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
}else if(theme==='trail'){
 hero.innerHTML=pic('vlt-trail-hero','View between a white horse’s ears down a lupine-lined trail')+'<div class="vlt-shade" aria-hidden="true"></div><div class="vlt-hero-in"></div>';
 hero.querySelector('.vlt-hero-in').append(head);
}
page.prepend(hero);

if(theme==='trail'){
 /* The ride in four stages, built from the verified itinerary; each card opens its stop on the map */
 const steps=[...document.querySelectorAll('#itinerary .tb-it')];
 const strip=document.createElement('section');strip.className='vlt-stages';strip.setAttribute('aria-label','The ride in four stages');
 strip.innerHTML='<div class="vlt-stages-h"><span class="tb-eyebrow">The ride, stage by stage</span><h2>From the stables into the lava, and back.</h2></div><ol></ol>';
 const ol=strip.querySelector('ol');
 steps.forEach((s,i)=>{const k=s.querySelector('.tb-it-t small')?.textContent||'',t=s.querySelector('.tb-it-t b')?.textContent||'',d=s.querySelector('.tb-it-b p')?.textContent||'';
  const li=document.createElement('li');li.innerHTML=`<button type="button"><img src="${M}vlt-stage-${i+1}.webp" alt="" loading="lazy" decoding="async"><span class="vlt-n">${i+1}</span><small>${k}</small><b>${t}</b><span class="vlt-d">${d}</span></button>`;
  li.querySelector('button').addEventListener('click',()=>{const b=s.querySelector('.tb-it-h');if(!s.classList.contains('open'))b.click();document.getElementById('itinerary').scrollIntoView({behavior:'smooth',block:'start'})});ol.append(li)});
 const tabs=main.querySelector('.cl-tabs');(tabs||main.firstElementChild).before(strip);
 /* Itinerary straight after the overview */
 const itin=main.querySelector('.cl-itin'),ov=main.querySelector('#overview');if(itin&&ov)ov.after(itin);
}
if(theme==='basalt'){
 main.querySelectorAll(':scope>section.tb-sec, :scope>.cl-itin, :scope>section.tb-reviews').forEach((s,i)=>s.dataset.vltN=String(i+1).padStart(2,'0'));
}
document.documentElement.classList.add('vlt-ready');
})();

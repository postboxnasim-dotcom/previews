(function(){
var d=document,root=d.querySelector('.tb-page');if(!root)return;
// read more toggles
root.querySelectorAll('[data-tb-expand]').forEach(function(b){
  var t=b.getAttribute('data-tb-expand')==='prev'?b.previousElementSibling:b.parentElement.querySelector('.tb-clamp4,.tb-clamp3');
  if(!t)return;
  function chk(){if(t.classList.contains('tb-open'))return;b.hidden=t.scrollHeight<=t.clientHeight+2;}
  setTimeout(chk,60);window.addEventListener('load',chk);
  b.addEventListener('click',function(){var o=t.classList.toggle('tb-open');var u=b.querySelector('u');(u||b.firstChild).textContent=o?'Read less':'Read more';});
});
// about: 3 lines everywhere, inline …Read more
root.querySelectorAll('[data-tb-about]').forEach(function(w){
  var a=w.querySelector('.tb-about'),b=w.querySelector('[data-tb-readmore]');
  function chk(){if(!w.classList.contains('open'))w.classList.toggle('fits',a.scrollHeight<=a.clientHeight+2);}
  setTimeout(chk,60);window.addEventListener('load',chk);window.addEventListener('resize',chk);
  b.addEventListener('click',function(){var o=w.classList.toggle('open');b.innerHTML=o?'<u>Read less</u>':'…<u>Read more</u>';if(!o)w.scrollIntoView({block:'nearest'});});
});
// review text: 4 lines + …Read more (carousel jumps to the full review; full reviews expand in place)
root.querySelectorAll('[data-tb-clampbox]').forEach(function(w){
  var p=w.querySelector('p');
  function chk(){if(!w.classList.contains('open'))w.classList.toggle('fits',p.scrollHeight<=p.clientHeight+2);}
  setTimeout(chk,60);window.addEventListener('load',chk);window.addEventListener('resize',chk);
});
root.querySelectorAll('[data-tb-toggle]').forEach(function(b){b.addEventListener('click',function(){var w=b.parentElement,o=w.classList.toggle('open');b.innerHTML=o?'<u>Read less</u>':'…<u>Read more</u>';});});
root.querySelectorAll('[data-tb-goto]').forEach(function(b){b.addEventListener('click',function(){var r=d.getElementById('tb-rev-'+b.getAttribute('data-tb-goto'));if(!r)return;var w=r.querySelector('[data-tb-clampbox]'),t=w&&w.querySelector('[data-tb-toggle]');if(w&&!w.classList.contains('open')){w.classList.add('open');if(t)t.innerHTML='<u>Read less</u>';}r.scrollIntoView({behavior:'smooth',block:'center'});r.classList.remove('flash');void r.offsetWidth;r.classList.add('flash');});});
// carousel: arrows on desktop and mobile, swipe on touch
root.querySelectorAll('.tb-carousel').forEach(function(c){
  var tr=c.querySelector('.tb-track'),pv=c.querySelector('.tb-car-btn.prev'),nx=c.querySelector('.tb-car-btn.next');
  function upd(){var max=tr.scrollWidth-tr.clientWidth-4;pv.hidden=tr.scrollLeft<=4;nx.hidden=tr.scrollLeft>=max||max<=0;}
  function go(dir){var card=tr.querySelector('.tb-rc');var step=card?card.getBoundingClientRect().width+16:tr.clientWidth*.8;tr.scrollBy({left:dir*step,behavior:'smooth'});}
  pv.addEventListener('click',function(){go(-1);});nx.addEventListener('click',function(){go(1);});
  tr.addEventListener('scroll',function(){requestAnimationFrame(upd);},{passive:true});window.addEventListener('resize',upd);setTimeout(upd,80);
});
// tabs — same logic as the Howth page: the last section whose top has passed under the tab bar is active;
// at the very bottom the last section wins.
var tabs=[].slice.call(root.querySelectorAll('.tb-tabs a')),tbar=root.querySelector('.tb-tabs'),secs=tabs.map(function(a){return d.getElementById(a.getAttribute('href').slice(1));}).filter(Boolean),lock=0;
function setOn(id){tabs.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+id);});var on=tbar&&tbar.querySelector('a.on');if(on&&tbar.scrollWidth>tbar.clientWidth)tbar.scrollTo({left:Math.max(0,on.offsetLeft-tbar.clientWidth/2+on.offsetWidth/2),behavior:'smooth'});}
function syncNav(){if(!secs.length||Date.now()<lock)return;var line=(tbar?(tbar.closest('.tb-tabs-wrap')||tbar).getBoundingClientRect().height:0)+(document.querySelector('.top')?.offsetHeight||0)+30,cur=secs[0];secs.forEach(function(s){if(s.getBoundingClientRect().top<=line)cur=s;});if(window.innerHeight+window.pageYOffset>=d.documentElement.scrollHeight-2)cur=secs[secs.length-1];setOn(cur.id);}
tabs.forEach(function(a){a.addEventListener('click',function(e){var el=d.getElementById(a.getAttribute('href').slice(1));if(!el)return;e.preventDefault();if(el.tagName==='DETAILS')el.open=true;setOn(el.id);lock=Date.now()+1000;el.scrollIntoView({behavior:'smooth',block:'start'});});});
var navTick=false;window.addEventListener('scroll',function(){if(navTick)return;navTick=true;requestAnimationFrame(function(){syncNav();navTick=false;});},{passive:true});window.addEventListener('resize',syncNav);syncNav();
// gallery viewer: big photo, arrows, swipe, counter, caption, thumbnails, keyboard
var vw=d.getElementById('tb-viewer'),vt=vw&&vw.querySelector('.tb-v-track'),vslides=vw?[].slice.call(vw.querySelectorAll('.tb-v-slide')):[],vthumbs=vw?[].slice.call(vw.querySelectorAll('[data-tb-thumb]')):[],vi=0;
function vSet(i){vi=Math.max(0,Math.min(vslides.length-1,i));var c=vw.querySelector('.tb-v-count b');if(c)c.textContent=vi+1;var im=vslides[vi]&&vslides[vi].querySelector('img');var closeups={1:'Riders on a trail beside purple lupines',2:'A rider against red volcanic rock',3:'Icelandic horses crossing shallow water'};vw.classList.toggle('sv-photo-focus',Object.hasOwn(closeups,vi));if(im&&Object.hasOwn(closeups,vi)){vw.style.setProperty('--sv-current-photo','url("'+im.getAttribute('src')+'")')}else{vw.style.removeProperty('--sv-current-photo')}vw.querySelector('.tb-v-cap').textContent=closeups[vi]||(im?im.alt:'');vthumbs.forEach(function(t,k){t.classList.toggle('on',k===vi);});var th=vthumbs[vi];if(th)th.scrollIntoView({block:'nearest',inline:'center'});vw.querySelector('.tb-v-nav.prev').disabled=vi===0;vw.querySelector('.tb-v-nav.next').disabled=vi===vslides.length-1;}
var vTarget=null,vTimer=0;
function vGo(i,instant){if(!vt)return;i=Math.max(0,Math.min(vslides.length-1,i));vTarget=i;clearTimeout(vTimer);vTimer=setTimeout(function(){vTarget=null;},900);vt.style.scrollBehavior=instant?'auto':'smooth';vt.scrollTo({left:i*vt.clientWidth});vSet(i);}
function vOpen(i){if(!vw)return;vw.hidden=false;d.body.style.overflow='hidden';vGo(i,true);}
function vClose(){if(!vw)return;vw.hidden=true;d.body.style.overflow='';}
if(vw){
  vw.querySelector('.tb-v-nav.prev').addEventListener('click',function(){vGo(vi-1);});
  vw.querySelector('.tb-v-nav.next').addEventListener('click',function(){vGo(vi+1);});
  vw.querySelector('[data-tb-vclose]').addEventListener('click',vClose);
  vthumbs.forEach(function(t,k){t.addEventListener('click',function(){vGo(k);});});
  var vtick=false;vt.addEventListener('scroll',function(){if(vtick)return;vtick=true;requestAnimationFrame(function(){vtick=false;var k=Math.round(vt.scrollLeft/vt.clientWidth);if(vTarget!==null){if(k===vTarget)vTarget=null;return;}if(k!==vi)vSet(k);});},{passive:true});
  d.addEventListener('keydown',function(e){if(vw.hidden)return;if(e.key==='ArrowRight')vGo(vi+1);else if(e.key==='ArrowLeft')vGo(vi-1);else if(e.key==='Escape')vClose();});
  window.addEventListener('resize',function(){if(!vw.hidden)vGo(vi,true);});
}
root.querySelectorAll('[data-tb-photo]').forEach(function(b){b.addEventListener('click',function(){vOpen(+b.getAttribute('data-tb-photo'));});});
// mobile hero: swipe strip with counter + arrows
var mg=root.querySelector('.tb-mgal');
if(mg){var mt=mg.querySelector('.tb-mgal-track'),mp=mg.querySelector('.tb-mgal-nav.prev'),mn=mg.querySelector('.tb-mgal-nav.next'),mc=mg.querySelector('.tb-mgal-count b'),mN=mt.children.length;
  function mUpd(){var k=Math.round(mt.scrollLeft/Math.max(1,mt.clientWidth));if(mc)mc.textContent=k+1;mp.hidden=k<=0;mn.hidden=k>=mN-1;}
  mt.addEventListener('scroll',function(){requestAnimationFrame(mUpd);},{passive:true});
  mp.addEventListener('click',function(){mt.scrollBy({left:-mt.clientWidth,behavior:'smooth'});});
  mn.addEventListener('click',function(){mt.scrollBy({left:mt.clientWidth,behavior:'smooth'});});
  setTimeout(mUpd,50);}
// tab bar edge fades (shows there are more tabs)
var tw=root.querySelector('.tb-tabs-wrap'),tn=tw&&tw.querySelector('.tb-tabs');
function tfade(){if(!tn)return;var max=tn.scrollWidth-tn.clientWidth;tw.classList.toggle('fade-l',tn.scrollLeft>4);tw.classList.toggle('fade-r',max>4&&tn.scrollLeft<max-4);}
if(tn){tn.addEventListener('scroll',function(){requestAnimationFrame(tfade);},{passive:true});window.addEventListener('resize',tfade);setTimeout(tfade,60);}
// on-page links (e.g. "(377 reviews)") glide to their section on this page
root.querySelectorAll('a[href^="#"]').forEach(function(a){if(a.closest('.tb-tabs'))return;var id=a.getAttribute('href').slice(1);if(!id)return;a.addEventListener('click',function(e){var el=d.getElementById(id);if(!el)return;e.preventDefault();el.scrollIntoView({behavior:'smooth',block:'start'});});});
root.querySelectorAll('[data-tb-close]').forEach(function(b){b.addEventListener('click',function(){b.closest('.tb-modal').hidden=true;d.body.style.overflow='';});});
d.addEventListener('keydown',function(e){if(e.key==='Escape')root.querySelectorAll('.tb-lightbox,.tb-modal').forEach(function(m){m.hidden=true;d.body.style.overflow='';});});
// floating bar hides while the in-page booking card is visible
var fl=root.querySelector('.tb-float'),cm=root.querySelector('.tb-checkout-m');
if(fl&&cm&&'IntersectionObserver' in window){new IntersectionObserver(function(es){fl.classList.toggle('tb-hide',es[0].isIntersecting);}).observe(cm);}
// custom embed modal
var bm=d.getElementById('tb-booking');
root.querySelectorAll('[data-tb-open="booking"]').forEach(function(b){b.addEventListener('click',function(){if(bm){bm.hidden=false;d.body.style.overflow='hidden';}});});
// save
root.querySelectorAll('[data-tb-save]').forEach(function(b){b.addEventListener('click',function(){b.classList.toggle('on');});});
})();

const dock=document.querySelector('.cl-bar'),card=document.querySelector('.cl-mcard'),mapCard=document.querySelector('.sv-github-map .tb-mapcard');
const renderDock=()=>{const view=innerHeight,action=card.querySelector('[data-official-book]').getBoundingClientRect(),map=mapCard.getBoundingClientRect();const inCard=action.width>0&&action.bottom>0&&action.top<view;const inMap=map.width>0&&map.top<view&&map.bottom>view*.30;const gone=inCard||inMap;dock.classList.toggle('away',gone);dock.toggleAttribute('inert',gone);};
let dockFrame=0;function queueDock(){if(!dockFrame)dockFrame=requestAnimationFrame(()=>{dockFrame=0;renderDock()})}window.addEventListener('scroll',queueDock,{passive:true});window.addEventListener('resize',queueDock,{passive:true});window.addEventListener('hashchange',queueDock);new ResizeObserver(queueDock).observe(document.querySelector('.tour-surface .cl-main'));queueDock();
const viewer=document.querySelector('#tb-viewer');let opener;
document.querySelectorAll('[data-tb-photo]').forEach(b=>b.addEventListener('click',()=>{opener=b;viewer.querySelector('[data-tb-vclose]').focus({preventScroll:true})}));
new MutationObserver(()=>{if(viewer.hidden)opener?.focus({preventScroll:true});document.body.classList.toggle('gallery-open',!viewer.hidden)}).observe(viewer,{attributes:true,attributeFilter:['hidden']});
viewer.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const els=[...viewer.querySelectorAll('button:not([hidden]):not(:disabled)')],first=els[0],last=els.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}});

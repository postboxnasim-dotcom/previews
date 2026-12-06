
(()=>{const dlg=document.querySelector('#sv-calendar'),host=dlg.querySelector('.sv-cal-host'),status=dlg.querySelector('.sv-cal-state'),close=dlg.querySelector('.sv-cal-close');let booted=false,opener,ready=false,timer;

let pending=null,openTimer,bookingFailed=false;const retry=dlg.querySelector('[data-sv-cal-retry]'),stateLabel=status.querySelector('p'),skeleton=status.querySelector('.sv-cal-placeholder');let settle;
const fail=()=>{if(ready)return;bookingFailed=true;syncBookingLabels();status.hidden=false;stateLabel.textContent='Live availability is taking longer than expected.';skeleton.hidden=true;retry.hidden=false;if(pending)openPanel()};
const reveal=()=>{if(ready)return;ready=true;bookingFailed=false;syncBookingLabels();clearTimeout(timer);clearTimeout(settle);status.hidden=true;host.classList.add('ready');if(pending)openPanel()};
function assess(f,h){if(!f||!Number.isFinite(h)||h<330||ready)return;clearTimeout(settle);settle=setTimeout(reveal,220)}
window.addEventListener('message',e=>{const f=host.querySelector('iframe');if(!f||e.source!==f.contentWindow||e.origin!=='https://widgets.bokun.io')return;if(typeof e.data==='string'&&e.data.startsWith('[iFrameSizer]'))assess(f,Number(e.data.split(':')[1]))});
const bind=()=>{const f=host.querySelector('iframe');if(!f)return;if(!f.dataset.horseBound){f.dataset.horseBound='1';f.title='Bókun live availability for the Volcanic Landscape Riding Tour';f.addEventListener('load',()=>assess(f,parseFloat(f.style.height)))}if(f.style.height)assess(f,parseFloat(f.style.height))};
new MutationObserver(bind).observe(host,{subtree:true,childList:true,attributes:true,attributeFilter:['style']});
function boot(){if(booted)return;booted=true;const script=document.createElement('script');script.async=true;script.src='https://widgets.bokun.io/assets/javascripts/apps/build/BokunWidgetsLoader.js?bookingChannelUUID=00202ec6-a6bd-46e0-90cd-c7c58071ddb8';script.addEventListener('error',()=>{booted=false;script.remove();fail()});script.addEventListener('load',()=>{if(!host.querySelector('iframe')&&typeof window.initializeBokunWidgets==='function')window.initializeBokunWidgets()});document.head.append(script)}
function start(){bookingFailed=false;syncBookingLabels();stateLabel.textContent='Preparing live availability…';retry.hidden=true;skeleton.hidden=false;clearTimeout(timer);timer=setTimeout(fail,14500);boot()}
retry.onclick=()=>{let f=host.querySelector('iframe');if(f){f.removeAttribute('style');f.src=f.src;}else if(booted&&typeof window.initializeBokunWidgets==='function')window.initializeBokunWidgets();start()};
const selector='[data-official-book]';


function syncBookingLabels(){const busy=!ready&&!bookingFailed;for(const btn of document.querySelectorAll('[data-official-book],.head-cta')){const header=btn.matches('.head-cta');if(header&&!document.body.classList.contains('tour-active')){btn.removeAttribute('aria-busy');continue}const span=btn.querySelector(header?'span':'[data-book-label]');if(span)span.textContent=busy?'Preparing availability…':'Check availability';btn.toggleAttribute('aria-busy',busy);if(busy)btn.setAttribute('aria-busy','true')}}
function openPanel(){if(!pending||dlg.open)return;clearTimeout(openTimer);opener=pending;pending=null;dlg.showModal();document.documentElement.classList.add('sv-cal-lock');close.focus()}
document.addEventListener('click',e=>{const a=e.target.closest(selector);if(!a)return;e.preventDefault();if(dlg.open||pending)return;pending=a;if(ready||bookingFailed){openPanel();return}openTimer=setTimeout(openPanel,4600)});
window.addEventListener('hashchange',()=>{if(pending){clearTimeout(openTimer);pending=null}syncBookingLabels()});
close.onclick=()=>dlg.close();dlg.addEventListener('click',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right)dlg.close()}});dlg.addEventListener('close',()=>{document.documentElement.classList.remove('sv-cal-lock');opener?.focus({preventScroll:true})});
{let go=false;const kick=e=>{if(go)return;if(e&&e.type==='scroll'&&(e.target!==document||scrollY<60))return;if(e&&e.isTrusted===false)return;go=true;evs.forEach(n=>removeEventListener(n,kick,true));start()};const evs=['pointerdown','touchstart','keydown','scroll','mousemove'];evs.forEach(n=>addEventListener(n,kick,{capture:true,passive:true}));document.addEventListener('click',e=>{if(e.target.closest(selector))kick()},true)}

if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const cards=[...document.querySelectorAll('.tour-review-grid .tour-rating,.sv-review-list li')],queue=[];let busy=false;
 const show=(card)=>{if(!card.classList.contains('sv-stack-wait'))return;card.classList.remove('sv-stack-wait');card.classList.add('sv-stack-in');};
 const next=()=>{const card=queue.shift();if(!card){busy=false;return;}show(card);setTimeout(next,145)};
 const observer=new IntersectionObserver(entries=>{
   const batch=entries.filter(e=>e.isIntersecting).sort((a,b)=>cards.indexOf(a.target)-cards.indexOf(b.target));
   for(const entry of batch){observer.unobserve(entry.target);queue.push(entry.target)}
   if(queue.length&&!busy){busy=true;next()}
 },{threshold:.13,rootMargin:'0px 0px -24px 0px'});
 cards.forEach(card=>{card.classList.add('sv-stack-wait');observer.observe(card);card.addEventListener('focusin',()=>{observer.unobserve(card);show(card)},{once:true})});
}

})();

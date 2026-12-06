
(()=>{
const list=document.querySelector('.sv-review-list'),source=list.querySelector(':scope>ol'),items=[...source.children],deck=document.createElement('div');
const mobile=matchMedia('(max-width:900px)'),reduced=matchMedia('(prefers-reduced-motion:reduce)');
deck.className='sv-mobile-deck';deck.setAttribute('role','region');deck.setAttribute('aria-label','Tripadvisor review cards');
deck.innerHTML='<div class="sv-deck-stage"><div class="sv-deck-back" aria-hidden="true"><i></i><i></i><i></i><div class="sv-deck-previous-peek"><p></p></div></div><div class="sv-deck-focus"></div><div class="sv-deck-peek" aria-hidden="true" inert><p></p></div><div class="sv-deck-controls"><button type="button" data-deck-prev aria-label="Previous guest review">‹</button><span class="sv-deck-count" aria-label="Review count"></span><button type="button" data-deck-next aria-label="Next guest review">›</button></div><span role="status" class="sv-deck-sr"></span></div>';
const stage=deck.firstElementChild,focus=deck.querySelector('.sv-deck-focus'),peek=deck.querySelector('.sv-deck-peek'),layers=[...deck.querySelectorAll('.sv-deck-back i')],previous=deck.querySelector('[data-deck-prev]'),next=deck.querySelector('[data-deck-next]'),count=deck.querySelector('.sv-deck-count'),status=deck.querySelector('[role=status]');
let current=-1,scrollFrame=0,scrollSkew=0;
function show(i,announce=false){
 i=Math.min(items.length-1,Math.max(0,i));if(i===current)return;

 const old=current;current=i;const item=items[i],card=document.createElement('article');
 const outgoing=focus.querySelector('.sv-deck-card:not(.sv-deck-exit)');
 card.className='sv-deck-card';card.style.cssText=item.style.cssText;card.innerHTML=item.innerHTML;card.setAttribute('aria-label','Review '+(i+1)+' of '+items.length);
 focus.querySelectorAll('.sv-deck-exit').forEach(c=>c.remove());
 if(outgoing&&old!==-1&&!reduced.matches&&mobile.matches){
   const direction=i>old?'up':'down';
   outgoing.classList.remove('sv-deck-enter','sv-flip-in-up','sv-flip-in-down');
   outgoing.setAttribute('aria-hidden','true');outgoing.inert=true;
   outgoing.classList.add('sv-deck-exit','sv-flip-out-'+direction);
   card.classList.add('sv-flip-in-'+direction);
   focus.append(card);
   setTimeout(()=>outgoing.remove(),420);
 }else focus.replaceChildren(card);
 layers.forEach((layer,j)=>{const other=items[(i+items.length-(3-j))%items.length];layer.style.setProperty('--outline',other.style.getPropertyValue('--card-edge'));layer.style.setProperty('--tone',other.style.getPropertyValue('--card-wash'));layer.style.setProperty('--in',(7-j*2)+'px');layer.style.setProperty('--y',(j*13)+'px')});
 const prevGhost=deck.querySelector('.sv-deck-previous-peek'),earlier=items[Math.max(0,i-1)];prevGhost.style.setProperty('--ghost-wash',earlier.style.getPropertyValue('--card-wash'));prevGhost.style.setProperty('--ghost-edge',earlier.style.getPropertyValue('--card-edge'));prevGhost.querySelector('p').textContent=i>0?earlier.querySelector('p').textContent:'';
 peek.hidden=i===items.length-1;
 if(!peek.hidden){const following=items[i+1];peek.style.setProperty('--peek-wash',following.style.getPropertyValue('--card-wash'));peek.style.setProperty('--peek-edge',following.style.getPropertyValue('--card-edge'));peek.querySelector('p').textContent=following.querySelector('p').textContent}
 previous.disabled=i===0;next.disabled=i===items.length-1;count.textContent=(i+1)+' / '+items.length;
 if(announce)status.textContent='Review '+(i+1)+' of '+items.length+', '+item.querySelector('b').textContent;
}

function mappedCard(){
 const y=deck.getBoundingClientRect().top;
 const head=document.querySelector('.top').offsetHeight||66;
 const start=Math.max(head+190,innerHeight*.68),end=head+12;
 return Math.max(0,Math.min(items.length-1,Math.round((start-y)*(items.length-1)/(start-end))));
}
function followScroll(){
 scrollFrame=0;
 if(!mobile.matches||list.getClientRects().length===0)return;
 if(deck.getBoundingClientRect().top>innerHeight){scrollSkew=0;show(0);return;}
 show(mappedCard()+scrollSkew);
}
function queueScroll(){if(!scrollFrame)scrollFrame=requestAnimationFrame(followScroll)}
function turn(delta){const i=Math.min(items.length-1,Math.max(0,current+delta));if(i!==current){scrollSkew=i-mappedCard();show(i,true)}}

previous.onclick=()=>turn(-1);next.onclick=()=>turn(1);
let x,y;
focus.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
focus.addEventListener('touchend',e=>{if(x===undefined)return;const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;x=undefined;if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.35)turn(dx<0?1:-1)},{passive:true});
list.insertBefore(deck,source.nextSibling);list.classList.add('sv-deck-ready');status.style.cssText='position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap';
show(0);window.addEventListener('scroll',queueScroll,{passive:true});window.addEventListener('resize',queueScroll,{passive:true});window.addEventListener('hashchange',()=>{scrollSkew=0;queueScroll()});
})();

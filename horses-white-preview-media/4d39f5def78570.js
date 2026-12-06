
(()=>{
const section=document.getElementById('itinerary'),mapEl=document.getElementById('tb-map'),card=section.querySelector('.tb-mapcard'),slot=section.querySelector('.tb-map-slot'),list=section.querySelector('.tb-itin-list'),steps=[...list.querySelectorAll('.tb-it')],small=matchMedia('(max-width:900px)');
const point=JSON.parse(mapEl.dataset.tbMap).items[0];
const views=[
 {title:'The Icelandic Horse',caption:'Meeting point · Almannadalsgata 13',zoom:16},
 {title:'Meet your horse',caption:'Riding introduction at the stables',zoom:17},
 {title:'Lava landscape',caption:'Area overview · exact riding trail not shown',zoom:13}
];
const activeName=section.querySelector('[data-tb-mc-name]'),activeCaption=section.querySelector('[data-tb-mc-kind]');
let map,pin,holder,active=0,frame=0,ready=false,errors=0;
function visible(){return mapEl.clientWidth>0&&mapEl.clientHeight>0}
function moveCard(){
 const step=active===null?null:steps[active];
 steps.forEach(n=>n.classList.toggle('has-map',small.matches&&n===step));
 if(small.matches&&step){
  if(!holder){holder=document.createElement('li');holder.className='tb-map-li'}
  if(step.nextElementSibling!==holder)step.after(holder);
  if(card.parentNode!==holder)holder.append(card);
 }else{
  if(card.parentNode!==slot)slot.append(card);
  if(holder?.isConnected)holder.remove();
 }
}
function render(i){
 const {title,caption,zoom}=views[i];
 card.dataset.mapStage=String(i); activeName.textContent=title;activeCaption.textContent=caption;
 if(map&&visible()){map.stop();map.invalidateSize({pan:false});map.setView(point.p,zoom,{animate:false});if(i===2)pin.closeTooltip();else pin.openTooltip();}
}
function schedule(i){
 cancelAnimationFrame(frame);
 frame=requestAnimationFrame(()=>{frame=0;render(i)});
}
function select(i,{fromPin=false}={}){
 const step=steps[i];
 active=small.matches&&active===i&&!fromPin?null:i;
 steps.forEach((n,k)=>{const isOpen=k===active;n.classList.toggle('open',isOpen);n.querySelector('button').setAttribute('aria-expanded',String(isOpen))});
 moveCard();schedule(active??0);
 if(fromPin){const control=step.querySelector('button');control.focus({preventScroll:true});if(control.getBoundingClientRect().top<90||control.getBoundingClientRect().bottom>innerHeight)control.scrollIntoView({block:'center',behavior:'instant'});}
}
function init(){
 if(map||!visible()||!window.L)return;
 mapEl.replaceChildren();
 map=L.map(mapEl,{scrollWheelZoom:false}).setView(point.p,views[active??0].zoom,{animate:false});
 const notice=document.createElement('p');notice.className='sv-map-network-note';notice.hidden=true;notice.textContent='Map tiles are temporarily unavailable. Use the Google Maps link for directions.';mapEl.append(notice);
 const tiles=L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',{maxZoom:19,attribution:'Tiles © Esri, HERE and contributors'});
 tiles.on('tileload',()=>{ready=true;mapEl.dataset.tiles='loaded';notice.hidden=true});
 tiles.on('tileerror',()=>{if(++errors>=3&&!ready)notice.hidden=false});
 tiles.addTo(map);
 const icon=L.divIcon({className:'sv-stables-pin',html:'<div class="tb-pin s on"><span aria-hidden="true">●</span></div>',iconSize:[30,30],iconAnchor:[15,30]});
 pin=L.marker(point.p,{icon,title:point.n}).addTo(map).bindTooltip(point.n,{direction:'top',offset:[0,-30],className:'tb-mtip'}).on('click',()=>select(0,{fromPin:true}));
 pin.getElement()?.setAttribute('aria-label','The Icelandic Horse meeting point');
 new ResizeObserver(()=>{if(visible())map.invalidateSize({pan:false,debounceMoveend:true})}).observe(mapEl);
 render(active??0);
}
steps.forEach((n,i)=>n.querySelector('button').addEventListener('click',()=>select(i)));
section.querySelectorAll('[data-tb-recenter],[data-tb-fit]').forEach(b=>b.addEventListener('click',()=>{init();schedule(active??0)}));
const expand=section.querySelector('[data-tb-expand-map]');
expand.setAttribute('aria-expanded','false');
expand.addEventListener('click',()=>{const open=card.classList.toggle('expanded');expand.textContent=open?'↙':'↗';expand.setAttribute('aria-expanded',String(open));expand.setAttribute('aria-label',open?'Shrink map':'Expand map');if(map&&visible())map.invalidateSize({pan:false});});
small.addEventListener('change',()=>{moveCard();schedule(active??0)});
moveCard();render(0);
const watcher=new IntersectionObserver(es=>{if(es[0].isIntersecting){init();if(map)watcher.disconnect()}},{rootMargin:'250px'});
watcher.observe(mapEl);
})();

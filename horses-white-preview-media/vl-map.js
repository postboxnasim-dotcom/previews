(()=>{
const section=document.getElementById('itinerary'),mapEl=document.getElementById('tb-map'),card=section.querySelector('.tb-mapcard'),slot=section.querySelector('.tb-map-slot'),list=section.querySelector('.tb-itin-list'),steps=[...list.querySelectorAll('.tb-it')],small=matchMedia('(max-width:900px)');
const point=JSON.parse(mapEl.dataset.tbMap).items[0];
const NOTE='Arrive 15 minutes before your ride';
const DIRECTIONS='https://www.google.com/maps/dir/?api=1&destination='+point.p.join(',');
const views=[
 {title:'The Icelandic Horse',caption:'Meeting point · '+NOTE,zoom:16},
 {title:'Meet your horse',caption:'Riding introduction at the stables',zoom:17},
 {title:'Lava landscape',caption:'Area overview · exact riding trail not shown',zoom:13},
 {title:'Back at the stables',caption:'Finish · Almannadalsgata 13',zoom:16}
];
const activeName=section.querySelector('[data-tb-mc-name]'),activeCaption=section.querySelector('[data-tb-mc-kind]');
let map,pin,holder,active=0,frame=0,ready=false,errors=0,failTimer=0;

/* Local fallback: a saved map of the verified meeting area, shown until live tiles load and kept if they fail */
const wrap=mapEl;
const fb=document.createElement('div');fb.className='vl-fallback';fb.dataset.state='showing';
fb.innerHTML='<img src="/horses-white-preview-media/vl-map-fallback.webp" width="960" height="600" alt="Map of the meeting area around Almannadalsgata 13, Reykjavík" loading="lazy" decoding="async">'
 +'<button type="button" class="vl-fb-pin" aria-label="The Icelandic Horse meeting point"><span class="tb-pin s on"><span aria-hidden="true">●</span></span></button>'
 +'<div class="vl-fb-tip" role="note"><b>'+point.n+'</b><span>'+NOTE+'</span></div>'
 +'<div class="vl-fb-foot"><span class="vl-fb-msg" hidden>Live map unavailable · showing saved map</span><span class="vl-fb-attr">© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors</span><a class="vl-fb-dir" href="'+DIRECTIONS+'" target="_blank" rel="noopener">Get directions ↗</a></div>';
wrap.append(fb);
const fbMsg=fb.querySelector('.vl-fb-msg');mapEl.classList.add('vl-fb-on');
fb.querySelector('.vl-fb-pin').addEventListener('click',()=>select(0,{fromPin:true}));
function useFallback(reason){fb.dataset.state='fallback';fb.hidden=false;fbMsg.hidden=false;mapEl.dataset.tiles=reason;card.dataset.mapMode='fallback';mapEl.classList.add('vl-fb-on')}
function useLive(){if(fb.dataset.state==='hidden')return;fb.dataset.state='hidden';fb.hidden=true;card.dataset.mapMode='live';mapEl.classList.remove('vl-fb-on')}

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
 card.dataset.mapStage=String(i);activeName.textContent=title;activeCaption.textContent=caption;
 fb.classList.toggle('area',i===2);
 if(map&&visible()){map.stop();map.invalidateSize({pan:false});map.setView(point.p,zoom,{animate:false});if(i===2)pin.closeTooltip();else pin.openTooltip();}
}
function schedule(i){cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{frame=0;render(i)})}
function select(i,{fromPin=false}={}){
 const step=steps[i];
 active=small.matches&&active===i&&!fromPin?null:i;
 steps.forEach((n,k)=>{const isOpen=k===active;n.classList.toggle('open',isOpen);n.querySelector('button').setAttribute('aria-expanded',String(isOpen))});
 moveCard();schedule(active??0);
 if(fromPin){const control=step.querySelector('button');control.focus({preventScroll:true});if(control.getBoundingClientRect().top<90||control.getBoundingClientRect().bottom>innerHeight)control.scrollIntoView({block:'center',behavior:'instant'});}
}
function recenter(){
 init();
 if(map&&visible()){map.stop();map.invalidateSize({pan:false});map.setView(point.p,views[0].zoom,{animate:true});pin.openTooltip();}
 fb.classList.remove('area');fb.classList.remove('pulse');void fb.offsetWidth;fb.classList.add('pulse');
}
function init(){
 if(map||!visible())return;
 if(!window.L){useFallback('no-leaflet');return}
 mapEl.querySelector('.tb-map-msg')?.remove();
 map=L.map(mapEl,{scrollWheelZoom:false}).setView(point.p,views[active??0].zoom,{animate:false});
 const tiles=L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',{maxZoom:19,attribution:'Tiles © Esri, HERE and contributors'});
 tiles.on('tileload',()=>{ready=true;clearTimeout(failTimer);mapEl.dataset.tiles='loaded';useLive()});
 tiles.on('tileerror',()=>{if(++errors>=2&&!ready)useFallback('blocked')});
 tiles.addTo(map);
 failTimer=setTimeout(()=>{if(!ready)useFallback('timeout')},6000);
 const icon=L.divIcon({className:'sv-stables-pin',html:'<div class="tb-pin s on"><span aria-hidden="true">●</span></div>',iconSize:[30,30],iconAnchor:[15,30]});
 pin=L.marker(point.p,{icon,title:point.n}).addTo(map).bindTooltip('<b>'+point.n+'</b><br>'+NOTE,{direction:'top',offset:[0,-30],className:'tb-mtip vl-tip',permanent:false}).on('click',()=>select(0,{fromPin:true}));
 pin.getElement()?.setAttribute('aria-label','The Icelandic Horse meeting point');
 new ResizeObserver(()=>{if(visible())map.invalidateSize({pan:false,debounceMoveend:true})}).observe(mapEl);
 render(active??0);
}
steps.forEach((n,i)=>n.querySelector('button').addEventListener('click',()=>select(i)));
section.querySelectorAll('[data-tb-recenter],[data-tb-fit]').forEach(b=>b.addEventListener('click',recenter));
const expand=section.querySelector('[data-tb-expand-map]');
expand.setAttribute('aria-expanded','false');
expand.addEventListener('click',()=>{const open=card.classList.toggle('expanded');expand.textContent=open?'↙':'↗';expand.setAttribute('aria-expanded',String(open));expand.setAttribute('aria-label',open?'Shrink map':'Expand map');if(map&&visible())map.invalidateSize({pan:false});});
small.addEventListener('change',()=>{moveCard();schedule(active??0)});
moveCard();render(0);
const watcher=new IntersectionObserver(es=>{if(es[0].isIntersecting){init();if(map||fb.dataset.state==='fallback')watcher.disconnect()}},{rootMargin:'250px'});
watcher.observe(mapEl);
})();

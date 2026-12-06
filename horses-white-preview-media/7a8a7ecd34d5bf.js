
(()=>{
 const home=document.querySelector('[data-page=home] .hero'),v=home.querySelector('video.sv-hero-film'),button=home.querySelector('.sv-film-control'),motion=matchMedia('(prefers-reduced-motion:reduce)');const pageMotion=document.querySelector('[data-sv-motion-toggle]'),stables=document.querySelector('.sv-stables-display'),narrowFilm=matchMedia('(max-width:900px)'), galleryViewer=document.querySelector('#tb-viewer');let banner=null,inView=false,loaded=false,pausedByUser=motion.matches||navigator.connection?.saveData===true,failed=false;
 const setup=()=>{if(loaded)return;loaded=true;v.muted=true;v.defaultMuted=true;v.src='/horses-white-preview-media/ride-loop.mp4 ' .trimEnd()};
 const label=(running)=>{const svg=running?'<path d="M8 5h3v14H8zM14 5h3v14h-3z"/>':'<path d="M8 5v14l11-7z"/>';button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+svg+'</svg><span>'+(running?'Pause video':'Play video')+'</span>';button.setAttribute('aria-label',running?'Pause background video':'Play background video')};
 function sync(){pageMotion.textContent=pausedByUser?'Enable background motion':'Pause background motion';if(failed)return;const visible=!!banner&&inView&&!document.hidden&&(galleryViewer.hidden||!banner.classList.contains('sv-tour-film-tile'));button.hidden=!visible||banner===home||banner?.classList.contains('sv-tour-film-tile');if(!visible||pausedByUser){v.pause();label(false);return}setup();v.play().catch(()=>{label(false)})}
 v.addEventListener('playing',()=>{v.classList.add('sv-film-visible');label(true)});
 v.addEventListener('pause',()=>label(false));v.addEventListener('error',()=>{failed=true;v.classList.remove('sv-film-visible');button.hidden=true});
 button.addEventListener('click',e=>{e.stopPropagation();if(pausedByUser||v.paused){pausedByUser=false;}else{pausedByUser=true;v.pause();v.classList.remove('sv-film-visible');}sync()});
 pageMotion.addEventListener('click',()=>{pausedByUser=!pausedByUser;if(pausedByUser)v.classList.remove('sv-film-visible');sync()});
 motion.addEventListener('change',()=>{pausedByUser=motion.matches;if(pausedByUser)v.classList.remove('sv-film-visible');sync()});
 const watch=new IntersectionObserver(entries=>{const entry=entries.find(e=>e.target===banner);if(!entry)return;inView=entry.isIntersecting&&entry.intersectionRatio>=.45;sync()},{threshold:[0,.45]});

 function visibleFraction(node){const b=node.getBoundingClientRect();return b.height?Math.max(0,Math.min(innerHeight,b.bottom)-Math.max(0,b.top))/b.height:0}
 function routeFilm(){
    const page=document.querySelector('[data-page]:not([hidden])');let target=page?.querySelector('.hero,.sv-film-banner'),controls=target;
    if(page?.dataset.page==='home'){target=stables&&visibleFraction(stables)>.20?stables:null;controls=target}
    if(page?.dataset.page==='volcanic-landscape'){
      target=page.querySelector(narrowFilm.matches?'.tb-mgal-slide[data-tb-photo="0"]':'.tb-g-main');
      controls=page.querySelector('.cl-gal');
      target?.classList.add('sv-tour-film-tile');
    }
    if(target===banner)return;
    watch.disconnect();banner=target;inView=!!target&&target.getBoundingClientRect().top<innerHeight-50&&target.getBoundingClientRect().bottom>50;
    if(target){if(v.parentNode!==target)target.append(v);if(button.parentNode!==controls)controls.append(button);watch.observe(target)}sync();
 }
 const homeFilmWatch=new IntersectionObserver(()=>{if(document.body.classList.contains('home-active'))routeFilm()},{threshold:[0,.20,.40,.60,.80,1]});homeFilmWatch.observe(home);if(stables)homeFilmWatch.observe(stables);
 routeFilm();window.addEventListener('hashchange',routeFilm);document.addEventListener('visibilitychange',sync);narrowFilm.addEventListener('change',routeFilm);
 new MutationObserver(sync).observe(galleryViewer,{attributes:true,attributeFilter:['hidden']});

})();

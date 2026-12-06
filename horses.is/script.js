const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu(returnFocus = false) {
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open navigation');
  navigation.classList.remove('is-open');
  if (returnFocus) toggle.focus();
}
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  navigation.classList.toggle('is-open', open);
});
navigation.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') closeMenu(true); });
matchMedia('(min-width: 761px)').addEventListener('change', () => closeMenu());
document.querySelectorAll('a[href="#group-ride"]').forEach(link => {
  link.addEventListener('click', () => { document.querySelector('#group-ride').open = true; });
});

document.querySelectorAll('.riding-gallery,.review-float').forEach(gallery => {
  const subject = gallery.classList.contains('review-float') ? 'reviews' : 'photos';
  const track = gallery.querySelector('.gallery-track');
  const viewport = gallery.querySelector('.gallery-window');
  const pauseButton = gallery.querySelector('.gallery-toggle');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let animation, visible = false, paused = false, hovering = false, focused = false;
  function sync() {
    gallery.classList.toggle('is-moving', visible && !paused && !document.hidden && !motion.matches);
    if (!animation) return;
    animation.updatePlaybackRate(hovering || focused ? 0.18 : 1);
    if (visible && !paused && !document.hidden) animation.play();
    else animation.pause();
  }
  function setup() {
    if (!visible && !motion.matches) { animation?.pause(); return; }
    animation?.cancel();
    animation = null;
    const still = motion.matches || !track.animate;
    gallery.classList.toggle('gallery-static', still);
    pauseButton.hidden = still;
    if (still) return;
    if (!track.querySelector('.gallery-copy')) {
      const template = track.querySelector('.gallery-copy-template');
      if (template) track.append(template.content.cloneNode(true));
    }
    const distance = track.firstElementChild.getBoundingClientRect().width;
    if (!distance) return;
    const requiredCopies = Math.ceil(viewport.clientWidth / distance) + 1;
    while (track.querySelectorAll('.gallery-copy').length < requiredCopies) {
      const copy = track.firstElementChild.cloneNode(true);
      copy.classList.add('gallery-copy');
      copy.setAttribute('aria-hidden', 'true');
      copy.inert = true;
      track.append(copy);
    }
    animation = track.animate([
      { transform: `translateX(${-distance}px)` },
      { transform: 'translateX(0px)' }
    ], { duration: distance / 26 * 1000, iterations: Infinity, easing: 'linear' });
    sync();
  }
  viewport.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') { hovering = true; sync(); } });
  viewport.addEventListener('pointerleave', () => { hovering = false; sync(); });
  gallery.addEventListener('focusin', () => { focused = true; sync(); });
  gallery.addEventListener('focusout', event => { if (!gallery.contains(event.relatedTarget)) { focused = false; sync(); } });
  pauseButton.addEventListener('click', () => {
    paused = !paused;
    pauseButton.setAttribute('aria-pressed', String(paused));
    pauseButton.innerHTML = paused ? `Play ${subject} <span aria-hidden="true">▷</span>` : `Pause ${subject} <span aria-hidden="true">Ⅱ</span>`;
    sync();
  });
  const resizeObserver = new ResizeObserver(setup);
  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    if (visible) resizeObserver.observe(viewport);
    else resizeObserver.unobserve(viewport);
    if (visible && !animation) setup(); else sync();
  }, { threshold: 0.05 }).observe(gallery);
  motion.addEventListener('change', setup);
  document.addEventListener('visibilitychange', sync);
  setup();
});

const ridingVideo = document.querySelector('video.riding-video');
if (ridingVideo) {
  const control = document.querySelector('.video-toggle');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let inView = false, userPaused = false;
  const label = () => {
    const playing = !ridingVideo.paused;
    control.innerHTML = playing ? 'Pause film <span aria-hidden="true">Ⅱ</span>' : 'Play film <span aria-hidden="true">▷</span>';
    control.setAttribute('aria-pressed', String(playing));
  };
  async function play() {
    if (!ridingVideo.getAttribute('src')) ridingVideo.src = ridingVideo.dataset.src;
    try { await ridingVideo.play(); } catch { /* Poster stays visible if autoplay is declined. */ }
    label();
  }
  new IntersectionObserver(entries => {
    inView = entries[0].isIntersecting;
    if (inView && !motion.matches && !userPaused && !document.hidden) play();
    else ridingVideo.pause();
  }, { threshold: .25 }).observe(ridingVideo);
  control.addEventListener('click', () => {
    if (ridingVideo.paused) { userPaused = false; play(); }
    else { userPaused = true; ridingVideo.pause(); }
  });
  ridingVideo.addEventListener('play', label);
  ridingVideo.addEventListener('pause', label);
  ridingVideo.addEventListener('error', () => { ridingVideo.dataset.failed = 'true'; ridingVideo.removeAttribute('src'); ridingVideo.load(); });
  motion.addEventListener('change', () => { if (motion.matches) ridingVideo.pause(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) ridingVideo.pause(); else if (inView && !motion.matches && !userPaused) play(); });
}

// Entrances are progressive enhancement: text remains visible without JavaScript.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const entrances = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.animate([{ opacity: .45, transform: 'translateY(18px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 650, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'none' });
      entrances.unobserve(entry.target);
    }
  }, { threshold: .12 });
  document.querySelectorAll('.section-heading,.tour-card,.review-card,.about>div,.contact>div,.footer-invitation>div,.cinema-heading,.gallery-heading').forEach(element => entrances.observe(element));
}

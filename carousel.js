'use strict';
// Dependency-free carousel on top of a CSS scroll-snap track.
// Without JS the track is still swipeable/scrollable, so content is never hidden.
(() => {
  const AUTOPLAY_MS = 4500;

  /** @param {HTMLElement} root */
  function setupCarousel(root) {
    const track = root.querySelector('[data-carousel-track]');
    const controls = root.querySelector('[data-carousel-controls]');
    const dotsHost = root.querySelector('[data-carousel-dots]');
    const prev = root.querySelector('[data-carousel-prev]');
    const next = root.querySelector('[data-carousel-next]');
    if (!track || !controls || !dotsHost || !prev || !next) return;

    const slides = [...track.children];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let pageCount = 1;
    let current = 0;
    let timer = null;
    let paused = false;
    let frame = null;

    const visibleCount = () => {
      const slideWidth = slides[0]?.getBoundingClientRect().width || 1;
      return Math.max(1, Math.round(track.clientWidth / slideWidth));
    };

    const offsetOf = (index) => slides[index].offsetLeft - slides[0].offsetLeft;

    function renderDots() {
      pageCount = Math.max(1, slides.length - visibleCount() + 1);
      dotsHost.replaceChildren(...Array.from({ length: pageCount }, (_, index) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'home-carousel-dot';
        dot.setAttribute('aria-label', `Xem nhóm ${index + 1} / ${pageCount}`);
        dot.addEventListener('click', () => goTo(index));
        return dot;
      }));
      controls.hidden = pageCount < 2;
      current = Math.min(current, pageCount - 1);
      markActive();
    }

    function markActive() {
      [...dotsHost.children].forEach((dot, index) => {
        if (index === current) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
    }

    function goTo(index) {
      current = (index + pageCount) % pageCount;
      track.scrollTo({ left: offsetOf(current), behavior: reduceMotion ? 'auto' : 'smooth' });
      markActive();
    }

    function syncFromScroll() {
      frame = null;
      const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
      if (atEnd) current = pageCount - 1;
      else {
        const distances = slides.slice(0, pageCount).map((_, index) => Math.abs(offsetOf(index) - track.scrollLeft));
        current = distances.indexOf(Math.min(...distances));
      }
      markActive();
    }

    const stop = () => { clearInterval(timer); timer = null; };
    const start = () => {
      stop();
      if (reduceMotion || paused || pageCount < 2 || document.hidden) return;
      timer = setInterval(() => goTo(current + 1), AUTOPLAY_MS);
    };
    const pause = () => { paused = true; stop(); };
    const resume = () => { paused = false; start(); };

    prev.addEventListener('click', () => { goTo(current - 1); start(); });
    next.addEventListener('click', () => { goTo(current + 1); start(); });
    track.addEventListener('scroll', () => { if (frame === null) frame = requestAnimationFrame(syncFromScroll); }, { passive: true });
    root.addEventListener('mouseenter', pause);
    root.addEventListener('mouseleave', resume);
    root.addEventListener('focusin', pause);
    root.addEventListener('focusout', (event) => { if (!root.contains(event.relatedTarget)) resume(); });
    track.addEventListener('pointerdown', pause);
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    window.addEventListener('resize', () => { renderDots(); start(); });

    renderDots();
    start();
  }

  document.querySelectorAll('[data-carousel]').forEach(setupCarousel);
})();

'use strict';
// Lightweight UI effects: sticky-header shadow and staggered scroll reveal.
// The reveal is fail-open: nothing is hidden until the moment an element is about to
// scroll into view, so content is always present for screenshots, previews and print.
(() => {
  const REVEAL_SELECTOR = [
    '.home-section-heading', '.home-service-card', '.home-feature-card', '.home-team-carousel',
    '.home-highlight-feature', '.home-highlight-card',
    '.home-news-feature', '.home-news-small', '.home-about > .container > *',
    '.section-title', '.model-card', '.problem-list li', '.risk-card', '.benefit',
    '.cost-copy', '.cost-commitments', '.scope-list li', '.scope-intro',
    '.related-card', '.consultation-copy', '.form-card',
  ].join(',');
  const STAGGER_MS = 80;
  const MAX_STAGGER_STEPS = 5;
  // Start the animation slightly before the element enters, so it never pops in visibly.
  const PRELOAD_MARGIN = '0px 0px 12% 0px';

  const header = document.querySelector('.header');
  if (header) {
    const updateHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) return;

  // Only animate elements that start below the first screen; anything already visible stays put.
  const foldLine = window.innerHeight;
  const targets = [...document.querySelectorAll(REVEAL_SELECTOR)]
    .filter((element) => element.getBoundingClientRect().top > foldLine);

  const siblingIndex = new Map();
  const delays = new Map(targets.map((element) => {
    const parent = element.parentElement;
    const index = siblingIndex.get(parent) ?? 0;
    siblingIndex.set(parent, index + 1);
    return [element, Math.min(index, MAX_STAGGER_STEPS) * STAGGER_MS];
  }));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const element = entry.target;
      element.style.setProperty('--reveal-delay', `${delays.get(element) ?? 0}ms`);
      element.classList.add('reveal-in');
      observer.unobserve(element);
    });
  }, { rootMargin: PRELOAD_MARGIN, threshold: 0 });

  targets.forEach((element) => observer.observe(element));
})();

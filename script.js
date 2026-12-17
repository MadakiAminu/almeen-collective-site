const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
}));

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const progress = document.querySelector('.scroll-progress');
const parallaxTargets = reducedMotion ? [] : document.querySelectorAll('.hero-grid, .digital-core');
let frame = 0;
const updateScrollEffects = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  if (progress) progress.style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`;
  document.documentElement.style.setProperty('--page-scroll', `${scrollY}px`);
  parallaxTargets.forEach(element => {
    const bounds = element.getBoundingClientRect();
    const offset = (innerHeight * 0.5 - (bounds.top + bounds.height * 0.5)) * 0.035;
    element.style.setProperty('--scroll-drift', `${offset.toFixed(1)}px`);
  });
  frame = 0;
};
addEventListener('scroll', () => {
  if (!frame) frame = requestAnimationFrame(updateScrollEffects);
}, { passive: true });
updateScrollEffects();

const revealTargets = document.querySelectorAll('.intro-layout, .principle, .service-card, .feature-image, .feature-copy, .research-layout, .research-image, .media-layout, .ip-card, .digital-panel, .academy-image, .academy-copy, .project-card, .contact-main, .request-panel');
if (!reducedMotion && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('motion-ready');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
  revealTargets.forEach((element, index) => {
    element.dataset.reveal = '';
    element.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 75}ms`);
    revealObserver.observe(element);
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());

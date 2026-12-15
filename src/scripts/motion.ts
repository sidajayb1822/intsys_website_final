// Scroll motion for every page. With reduced motion on, everything stays still and fully visible.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);

const all = (sel: string) => gsap.utils.toArray<HTMLElement>(sel);
const mm = gsap.matchMedia();

mm.add('(prefers-reduced-motion: no-preference)', () => {
  document.documentElement.classList.add('motion');

  const lenis = new Lenis({ anchors: true, lerp: 0.12 });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (t: number) => lenis.raf(t * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  const onMenu = (e: Event) => ((e as CustomEvent<boolean>).detail ? lenis.stop() : lenis.start());
  document.addEventListener('menu', onMenu);

  gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: true } });

  // Hero: the picture sinks and grows while the text lifts away.
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (hero) {
    const st = { trigger: hero, start: () => `top top+=${document.querySelector<HTMLElement>('.site-header')?.offsetHeight ?? 0}`, end: 'bottom top', scrub: true };
    const bg = hero.querySelector('[data-hero-bg]');
    if (bg) gsap.fromTo(bg, { y: 0, scale: 1.06 }, { y: 280, scale: 1.2, ease: 'none', scrollTrigger: st });
    hero.querySelectorAll('[data-hero-fg]').forEach((el) =>
      gsap.to(el, { y: -120, opacity: 0, ease: 'none', scrollTrigger: { ...st, end: 'bottom top+=15%' } }));
    hero.querySelectorAll('[data-hero-strip]').forEach((el) =>
      gsap.to(el, { y: -60, ease: 'none', scrollTrigger: st }));
  }

  // Only the end is clamped (so items at the foot of a page still finish). Clamping the start too gives
  // items near the top of the page a zero-length range on tall screens, and they never appear.
  all('[data-reveal]').forEach((el) =>
    gsap.from(el, {
      opacity: 0, y: 50, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'clamp(top 74%)', scrub: true },
    }));

  // Panels that open like a shutter. data-wipe="x" opens sideways.
  all('[data-wipe]').forEach((el) =>
    gsap.fromTo(el,
      { clipPath: el.dataset.wipe === 'x' ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 100% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: el, start: 'top 95%', end: 'clamp(top 45%)', scrub: true } }));

  all('[data-drift]').forEach((el) =>
    gsap.fromTo(el, { yPercent: -8, scale: 1.18 }, {
      yPercent: 8, scale: 1.18, ease: 'none',
      scrollTrigger: { trigger: el.parentElement!, start: 'top bottom', end: 'bottom top', scrub: true },
    }));

  all('[data-grow-x]').forEach((el) =>
    gsap.from(el, { scaleX: 0, transformOrigin: '0 50%', ease: 'none', scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 60%', scrub: true } }));

  all('[data-slide-x]').forEach((el) =>
    gsap.fromTo(el, { xPercent: 10 }, { xPercent: -30, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } }));

  all('[data-ink]').forEach((el) =>
    gsap.from(el, { color: '#3a414b', ease: 'none', scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 45%', scrub: true } }));

  return () => {
    document.documentElement.classList.remove('motion');
    document.removeEventListener('menu', onMenu);
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
});

// Pages that change height (filters, tabs) ask for positions to be measured again.
document.addEventListener('layout', () => ScrollTrigger.refresh());
document.fonts?.ready.then(() => ScrollTrigger.refresh());

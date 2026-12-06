import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { createCluster } from './cluster';

declare global {
  interface Window {
    __animFallback?: number;
  }
}

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => el.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => [...el.querySelectorAll<T>(s)];

if (window.__animFallback) clearTimeout(window.__animFallback);

/* ------------------------------------------------------------------ Hero canvas */
const canvas = $<HTMLCanvasElement>('.hero-canvas');
const cluster = canvas ? createCluster(canvas, { animate: !reduce }) : null;

/* ------------------------------------------------------------------ Nav + menu (toujours actifs) */
const nav = $('.nav')!;
const burger = $<HTMLButtonElement>('.burger');
const closeMenu = () => {
  root.classList.remove('menu-open');
  burger?.setAttribute('aria-expanded', 'false');
};
burger?.addEventListener('click', () => {
  const open = root.classList.toggle('menu-open');
  burger.setAttribute('aria-expanded', String(open));
  if (open) lenis?.stop();
  else lenis?.start();
});
$$('.mobile-menu a').forEach((a) => a.addEventListener('click', () => { closeMenu(); lenis?.start(); }));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && root.classList.contains('menu-open')) { closeMenu(); lenis?.start(); }
});

let lenis: Lenis | null = null;

if (reduce) {
  // Pas d'animations : le contenu est déjà visible grâce à l'absence de .js-anim
  let last = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    nav.classList.toggle('is-scrolled', y > 40);
    last = y;
  }, { passive: true });
  void last;
} else {
  initMotion();
}

function initMotion() {
  /* ---------------------------------------------------------------- Smooth scroll */
  lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis!.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  $$<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href')!;
      const target = id === '#top' ? 0 : $(id);
      if (target === null) return;
      e.preventDefault();
      lenis!.scrollTo(target as HTMLElement | number, { offset: id === '#top' ? 0 : -20, duration: 1.6 });
      if (id !== '#top') history.replaceState(null, '', id);
    });
  });

  /* ---------------------------------------------------------------- Nav behaviour */
  let lastY = 0;
  lenis.on('scroll', ({ scroll }: { scroll: number }) => {
    nav.classList.toggle('is-scrolled', scroll > 40);
    const down = scroll > lastY && scroll > window.innerHeight * 0.6;
    if (!root.classList.contains('menu-open')) nav.classList.toggle('is-hidden', down);
    lastY = scroll;
  });

  const progressBar = $('.progress');
  if (progressBar) {
    gsap.to(progressBar, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
    });
  }

  $$<HTMLAnchorElement>('.nav-links a').forEach((link) => {
    const section = $(link.getAttribute('href')!);
    if (!section) return;
    ScrollTrigger.create({
      trigger: section,
      start: 'top 50%',
      end: 'bottom 50%',
      onToggle: (self) => link.classList.toggle('is-active', self.isActive),
    });
  });

  /* ---------------------------------------------------------------- Intro + hero entrance */
  const intro = $('.intro');
  const count = $('.intro-count');
  const heroChars = $$('.hero-name .char');
  const heroFades = $$('[data-hero-fade]');
  gsap.set(heroFades, { opacity: 0, y: 16 });

  // L'intro ne se joue qu'une fois par session (pas à chaque changement de langue)
  let seen = false;
  try { seen = sessionStorage.getItem('intro') === '1'; sessionStorage.setItem('intro', '1'); } catch { /* stockage indisponible */ }
  const playIntro = !!(intro && count) && !seen;
  if (intro && !playIntro) intro.style.display = 'none';

  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  if (intro && count && playIntro) {
    const counter = { v: 0 };
    lenis.stop();
    tl.from('.intro-name span', { yPercent: 110, duration: 0.8 }, 0)
      .to('.intro-bar', { scaleX: 1, duration: 1.1, ease: 'power3.inOut' }, 0)
      .to(counter, {
        v: 100,
        duration: 1.1,
        ease: 'power3.inOut',
        onUpdate: () => { count.textContent = String(Math.round(counter.v)).padStart(3, '0'); },
      }, 0)
      .to(intro, { clipPath: 'inset(0 0 100% 0)', duration: 1.0, ease: 'expo.inOut' }, 1.2)
      .set(intro, { display: 'none' })
      .add(() => lenis!.start());
  }
  tl.to(heroChars, { y: 0, duration: 1.4, stagger: 0.045 }, playIntro ? 1.55 : 0.1)
    .to(heroFades, { opacity: 1, y: 0, duration: 1.2, stagger: 0.08 }, '-=1.0')
    .from(canvas, { opacity: 0, scale: 1.08, duration: 2.2, ease: 'power2.out' }, playIntro ? 1.3 : 0);

  /* ---------------------------------------------------------------- Hero scroll */
  ScrollTrigger.create({
    trigger: '.hero',
    start: 'top top',
    end: 'bottom top',
    scrub: true,
    onUpdate: (self) => cluster?.setProgress(self.progress),
  });
  gsap.to('.hero-name', {
    yPercent: -18,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  });
  gsap.to('.hero-inner, .hero-top', {
    opacity: 0,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: '35% top', end: '85% top', scrub: true },
  });

  /* ---------------------------------------------------------------- Statement : mots qui s'allument */
  const words = $$('.statement-lines .w');
  if (words.length) {
    gsap.to(words, {
      color: '#f3f2ee',
      stagger: 0.12,
      ease: 'none',
      scrollTrigger: { trigger: '.statement-lines', start: 'top 78%', end: 'bottom 45%', scrub: 0.6 },
    });
  }

  /* ---------------------------------------------------------------- Titres ligne par ligne */
  $$('[data-lines]').forEach((el) => {
    gsap.to($$('.line-mask > span', el), {
      y: 0,
      duration: 1.3,
      ease: 'expo.out',
      stagger: 0.1,
      scrollTrigger: { trigger: el, start: 'top 88%' },
    });
  });

  /* ---------------------------------------------------------------- Révélations génériques */
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 90%',
    onEnter: (batch) =>
      gsap.to(batch, { opacity: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: 0.08, overwrite: true }),
  });

  /* ---------------------------------------------------------------- Compteurs */
  $$('[data-count]').forEach((el) => {
    const raw = el.dataset.count!;
    const sep = raw.includes(',') ? ',' : '.';
    const decimals = raw.includes(sep) ? raw.split(sep)[1].length : 0;
    const end = parseFloat(raw.replace(',', '.'));
    const obj = { v: 0 };
    el.textContent = (0).toFixed(decimals).replace('.', sep);
    gsap.to(obj, {
      v: end,
      duration: 2,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%' },
      onUpdate: () => { el.textContent = obj.v.toFixed(decimals).replace('.', sep); },
    });
  });

  /* ---------------------------------------------------------------- Panneau qui s'ouvre en plein écran */
  const stage = $('[data-expand]');
  if (stage) {
    const panel = $('.expand-panel', stage)!;
    const rack = $('.rack-holder', stage);
    const copy = $$('.expand-copy > *', stage);
    const titleLines = $$('.expand-title .line-mask > span', stage);
    gsap.set(titleLines, { yPercent: 105 });
    const etl = gsap.timeline({
      scrollTrigger: { trigger: stage, start: 'top top', end: '+=140%', pin: true, scrub: 0.8, anticipatePin: 1 },
    });
    etl.fromTo(panel, { clipPath: 'inset(16% 20% 16% 20% round 32px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'power2.inOut', duration: 1 }, 0);
    if (rack) etl.from(rack, { scale: 1.25, yPercent: -40, opacity: 0.4, ease: 'power2.out', duration: 1 }, 0);
    etl.to(copy, { opacity: 1, duration: 0.3, stagger: 0.05 }, 0.55)
      .to(titleLines, { yPercent: 0, duration: 0.45, stagger: 0.08, ease: 'power3.out' }, 0.6)
      .to({}, { duration: 0.35 });
  }

  /* ---------------------------------------------------------------- Défilement horizontal des cartes */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', () => {
    const wrap = $('[data-hscroll]');
    const track = $('.hscroll-track');
    if (!wrap || !track) return;
    const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
    const tween = gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: wrap,
        start: 'center 55%',
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.8,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      },
    });
    $$('[data-card]').forEach((card, i) => {
      gsap.from(card, {
        opacity: 0,
        y: 60,
        rotate: i % 2 ? 1.5 : -1.5,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left 95%' },
      });
    });
  });
  mm.add('(max-width: 900px)', () => {
    gsap.from('[data-card]', {
      opacity: 0,
      y: 40,
      duration: 1,
      ease: 'expo.out',
      stagger: 0.08,
      scrollTrigger: { trigger: '[data-hscroll]', start: 'top 85%' },
    });
  });

  /* ---------------------------------------------------------------- Schémas : tracés + nœuds */
  $$('[data-figure]').forEach((fig) => {
    const paths = $$<SVGGeometryElement>('.draw', fig);
    paths.forEach((p) => {
      const len = Math.ceil(p.getTotalLength?.() ?? 400);
      const dashed = p.classList.contains('dash');
      if (dashed) {
        gsap.set(p, { opacity: 0 });
      } else {
        p.style.strokeDasharray = `${len}`;
        p.style.strokeDashoffset = `${len}`;
      }
    });
    const pops = $$('.pop', fig);
    gsap.set(pops, { opacity: 0, scale: 0.85, transformOrigin: '50% 50%', transformBox: 'fill-box' } as gsap.TweenVars);
    gsap.set(fig, { opacity: 0, y: 30 });

    const ftl = gsap.timeline({ scrollTrigger: { trigger: fig, start: 'top 85%' } });
    ftl.to(fig, { opacity: 1, y: 0, duration: 1, ease: 'expo.out' })
      .to(paths.filter((p) => !p.classList.contains('dash')), { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', stagger: 0.04 }, 0.2)
      .to(paths.filter((p) => p.classList.contains('dash')), { opacity: (_i: number, el: Element) => Number(el.getAttribute('opacity') ?? 1), duration: 0.8, stagger: 0.05 }, 0.6)
      .to(pops, { opacity: 1, scale: 1, duration: 0.9, ease: 'back.out(1.6)', stagger: 0.06 }, 0.5);
  });

  /* ---------------------------------------------------------------- Index des projets en parallaxe */
  $$('.project').forEach((proj) => {
    const idx = $('.project-index', proj);
    if (!idx) return;
    gsap.fromTo(idx, { yPercent: 25 }, {
      yPercent: -10,
      ease: 'none',
      scrollTrigger: { trigger: proj, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  /* ---------------------------------------------------------------- Timeline */
  const tlLine = $('.timeline-line span');
  if (tlLine) {
    gsap.to(tlLine, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 70%', scrub: 0.5 },
    });
  }

  /* ---------------------------------------------------------------- Marquee lié à la vitesse de scroll */
  const marquee = $('.marquee-track');
  if (marquee) {
    let skew = 0;
    lenis.on('scroll', ({ velocity }: { velocity: number }) => {
      skew = gsap.utils.clamp(-12, 12, velocity * 0.4);
    });
    gsap.ticker.add(() => {
      const cur = Number(gsap.getProperty(marquee, 'skewX')) || 0;
      gsap.set(marquee, { skewX: cur + (skew - cur) * 0.12 });
      skew *= 0.9;
    });
  }

  /* ---------------------------------------------------------------- Pointeur, magnétisme, spotlight */
  if (finePointer) {
    const cursor = $('.cursor');
    if (cursor) {
      const xTo = gsap.quickTo(cursor, 'x', { duration: 0.35, ease: 'power3' });
      const yTo = gsap.quickTo(cursor, 'y', { duration: 0.35, ease: 'power3' });
      window.addEventListener('pointermove', (e) => {
        xTo(e.clientX);
        yTo(e.clientY);
        cursor.classList.add('is-visible');
      }, { passive: true });
      document.addEventListener('pointerleave', () => cursor.classList.remove('is-visible'));
      $$('a, button, [data-hover]').forEach((el) => {
        el.addEventListener('pointerenter', () => cursor.classList.add('is-hover'));
        el.addEventListener('pointerleave', () => cursor.classList.remove('is-hover'));
      });
    }

    $$('[data-magnetic]').forEach((el) => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * 0.3);
        yTo((e.clientY - (r.top + r.height / 2)) * 0.4);
      });
      el.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
    });

    $$('.card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });
  }

  /* ---------------------------------------------------------------- Recalcul après chargement des polices */
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

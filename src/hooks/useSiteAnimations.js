import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';

const DESKTOP_POINTER = '(min-width: 900px) and (hover: hover) and (pointer: fine)';

function initScrollReveals() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    document.documentElement.classList.remove('reveal-enabled');
    return () => {};
  }

  document.documentElement.classList.add('reveal-enabled');

  const elements = [...document.querySelectorAll('[data-reveal]')];
  if (!elements.length) return () => {};

  const showElement = (el) => {
    const delay = el.getAttribute('data-delay');
    if (delay) el.style.setProperty('--reveal-delay', `${Math.min(Number(delay), 240)}ms`);
    el.classList.add('is-visible');
  };

  if (!('IntersectionObserver' in window)) {
    elements.forEach(showElement);
    return () => {};
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        showElement(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.04, rootMargin: '0px 0px 40px 0px' },
  );

  elements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 1.02) {
      showElement(el);
    } else {
      observer.observe(el);
    }
  });

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      elements.forEach((el) => {
        if (el.classList.contains('is-visible')) return;
        if (el.getBoundingClientRect().top < window.innerHeight * 1.05) {
          showElement(el);
          observer.unobserve(el);
        }
      });
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  return () => {
    observer.disconnect();
    window.removeEventListener('scroll', onScroll);
  };
}

function initSpotlightCards() {
  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !window.matchMedia(DESKTOP_POINTER).matches
  ) {
    return () => {};
  }

  const cards = [...document.querySelectorAll('.spotlight-card')];
  const cleanups = cards.map((card) => {
    let raf = 0;
    const onMove = (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mx', `${x.toFixed(1)}%`);
        card.style.setProperty('--my', `${y.toFixed(1)}%`);
      });
    };
    card.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      card.removeEventListener('pointermove', onMove);
    };
  });

  return () => cleanups.forEach((fn) => fn());
}

function initParallax() {
  const frames = [...document.querySelectorAll('[data-parallax]')];
  if (!frames.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  let raf = 0;
  const update = () => {
    raf = 0;
    const vh = window.innerHeight;
    frames.forEach((f) => {
      const img = f.firstElementChild;
      const r = f.getBoundingClientRect();
      if (!img || r.bottom < -100 || r.top > vh + 100) return;
      const k = ((r.top + r.height / 2) / vh - 0.5) * -1;
      img.style.translate = `0 ${(k * 7).toFixed(2)}%`;
    });
  };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  return () => {
    if (raf) cancelAnimationFrame(raf);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
  };
}

function initSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const lenis = new Lenis({ duration: 1.25, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
  let raf = requestAnimationFrame(function loop(t) {
    lenis.raf(t);
    raf = requestAnimationFrame(loop);
  });
  return () => {
    cancelAnimationFrame(raf);
    lenis.destroy();
  };
}

export default function useSiteAnimations() {
  const { pathname } = useLocation();

  useEffect(() => initSmoothScroll(), []);

  useEffect(() => {
    let stops = [];
    const id = requestAnimationFrame(() => {
      stops = [initScrollReveals(), initSpotlightCards(), initParallax()];
    });

    return () => {
      cancelAnimationFrame(id);
      stops.forEach((stop) => stop());
    };
  }, [pathname]);
}

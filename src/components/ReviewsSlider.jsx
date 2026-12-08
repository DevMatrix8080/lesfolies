import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Stars from './Stars';

export default function ReviewsSlider({ reviews }) {
  const trackRef = useRef(null);
  const [idx, setIdx] = useState(0);
  const [maxIdx, setMaxIdx] = useState(0);
  const idxRef = useRef(0);

  const metrics = useCallback(() => {
    const track = trackRef.current;
    if (!track || !track.children.length) return { step: 0, max: 0 };
    const slides = [...track.children];
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    const step = slides[0].getBoundingClientRect().width + gap;
    const perView = Math.max(1, Math.floor((track.parentElement.clientWidth + gap) / step + 0.01));
    return { step, max: Math.max(0, slides.length - perView) };
  }, []);

  const go = useCallback(
    (i) => {
      const { step, max } = metrics();
      setMaxIdx(max);
      const next = Math.min(Math.max(i, 0), max);
      idxRef.current = next;
      setIdx(next);
      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${-next * step}px,0,0)`;
      }
    },
    [metrics],
  );

  useLayoutEffect(() => {
    go(0);
  }, [go]);

  useEffect(() => {
    const onResize = () => go(idxRef.current);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [go]);

  const startX = useRef(null);
  const onTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (startX.current === null) return;
    const dx = e.changedTouches[0].clientX - startX.current;
    if (Math.abs(dx) > 40) go(idxRef.current + (dx < 0 ? 1 : -1));
    startX.current = null;
  };

  return (
    <div data-reveal="up" className="relative overflow-hidden">
      <div
        ref={trackRef}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="flex gap-5 transition-transform duration-[900ms] ease-[var(--ease-expo)] will-change-transform md:gap-6"
      >
        {reviews.map((r, i) => (
          <figure
            key={i}
            className="group flex w-full shrink-0 flex-col justify-between rounded-[2rem] border border-ink/10 bg-paper p-8 transition-colors duration-500 hover:border-accent-500 hover:bg-white sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-1rem)] md:p-10"
          >
            <div>
              <div className="mb-5 flex items-center justify-between">
                <Stars />
                <span aria-hidden="true" className="font-display text-3xl leading-none text-accent-300">
                  “
                </span>
              </div>
              <blockquote className="font-display text-[1.45rem] italic leading-[1.3] tracking-[-0.01em] text-deep">
                {r.testo.replace(/^[“"]|[”"]$/g, '')}
              </blockquote>
            </div>
            <figcaption className="mt-6 flex items-center justify-between border-t border-ink/10 pt-4 text-xs tracking-wide text-ink-muted">
              <span className="font-medium text-deep">{r.autore}</span>
              <span className="text-sm font-medium text-accent-700">
                {r.fonte}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Controls */}
      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(idx - 1)}
          disabled={idx === 0}
          aria-label="Recensione precedente"
          className="inline-flex size-12 cursor-pointer items-center justify-center rounded-full border border-ink/25 text-deep transition-[color,background-color,border-color,transform,opacity] duration-500 hover:border-deep hover:bg-deep hover:text-paper disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-ink/25 disabled:hover:bg-transparent disabled:hover:text-deep"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="size-4">
            <path d="M19 12H5M11 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="flex items-center gap-2" role="group" aria-label="Scegli recensione">
          {Array.from({ length: maxIdx + 1 }).map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Gruppo recensioni ${i + 1}`}
              aria-current={i === idx}
              onClick={() => go(i)}
              className={`relative h-[3px] cursor-pointer before:absolute before:inset-x-0 before:-inset-y-5 before:content-['']  transition-[color,background-color,border-color,transform,opacity] duration-700 ease-[var(--ease-expo)] ${
                i === idx ? 'w-10 bg-accent-600' : 'w-5 bg-ink/20 hover:bg-ink/40'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => go(idx + 1)}
          disabled={idx >= maxIdx}
          aria-label="Recensione successiva"
          className="inline-flex size-12 cursor-pointer items-center justify-center rounded-full border border-ink/25 text-deep transition-[color,background-color,border-color,transform,opacity] duration-500 hover:border-deep hover:bg-deep hover:text-paper disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-ink/25 disabled:hover:bg-transparent disabled:hover:text-deep"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="size-4">
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}

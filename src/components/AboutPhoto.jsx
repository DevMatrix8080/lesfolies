import FallbackImg from './FallbackImg';

export default function AboutPhoto({
  src = 'images/atelier-interior.jpg',
  alt = 'Interno del centro estetico Les Folies a Lido di Jesolo',
  badge,
}) {
  return (
    <div className="relative">
      <div data-reveal="scale" data-parallax className="group relative aspect-[4/5] w-full overflow-hidden rounded-[2.75rem] bg-paper-warm">
        <FallbackImg
          src={src}
          alt={alt}
          className="size-full scale-[1.12] object-cover transition-transform duration-[1600ms] ease-[var(--ease-expo)] group-hover:scale-[1.15]"
        />
      </div>

      {badge && (
        <div className="absolute -bottom-6 -right-2 z-10 rounded-[1.5rem] bg-deep px-6 py-5 text-paper shadow-[0_24px_48px_-20px_rgba(75,40,54,0.5)] sm:-right-6">
          <b className="block font-display text-4xl leading-none text-gold-light tabular-nums">{badge.anno}</b>
          <span className="mt-2 block text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-paper/70">
            {badge.testo}
          </span>
        </div>
      )}
    </div>
  );
}

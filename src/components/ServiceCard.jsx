import FallbackImg from './FallbackImg';
import { contatti } from '../data/site';

export default function ServiceCard({
  img,
  alt,
  fallback,
  durata,
  title,
  children,
  prezzo,
  da,
  category,
  delay = 0,
  animateIn = false,
}) {
  const waHref = `${contatti.whatsapp}?text=${encodeURIComponent(
    `Ciao Les Folies! Vorrei informazioni per: ${title}.`,
  )}`;

  return (
    <article
      style={animateIn ? { animationDelay: `${delay}ms` } : undefined}
      className={`group flex flex-col ${
        animateIn ? 'animate-hero-in' : ''
      }`}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-paper-warm">
        <FallbackImg
          src={img}
          alt={alt}
          fallback={fallback}
          loading="eager"
          className="size-full object-cover transition-transform duration-[1400ms] ease-[var(--ease-expo)] group-hover:scale-[1.04]"
        />
        <div className="absolute top-0 left-0 flex w-full items-start justify-between gap-2 p-4">
          {category ? (
            <span className="rounded-full bg-paper px-3.5 py-1.5 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-deep">
              {category}
            </span>
          ) : (
            <span />
          )}
          <span className="rounded-full bg-deep px-3.5 py-1.5 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-gold-light">
            {durata}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-[1.65rem] leading-[1.1] tracking-[-0.015em] text-deep">{title}</h3>
          <span className="shrink-0 font-display text-[1.5rem] leading-none text-accent-600 tabular-nums">
            {da && <span className="mr-1 font-text text-[0.65rem] uppercase tracking-widest text-ink-muted">da</span>}
            {prezzo}
          </span>
        </div>
        <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-ink-muted">{children}</p>

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="u-link mt-4 inline-flex min-h-11 w-fit items-center gap-2 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-deep"
        >
          Prenota su WhatsApp
          <span aria-hidden="true" className="transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-1">
            →
          </span>
        </a>
      </div>
    </article>
  );
}

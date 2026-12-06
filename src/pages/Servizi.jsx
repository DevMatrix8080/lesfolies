import { useEffect, useRef, useState } from 'react';
import PageMeta from '../components/PageMeta';
import PageHero from '../components/PageHero';
import FallbackImg from '../components/FallbackImg';
import Button from '../components/Button';
import { categorie, categorieNav } from '../data/servizi';
import { contatti } from '../data/site';

function CatNav() {
  const navRef = useRef(null);
  const linkRefs = useRef({});
  const [attiva, setAttiva] = useState(categorieNav[0]?.href.slice(1) ?? null);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const sezioni = categorieNav
      .map((c) => document.getElementById(c.href.slice(1)))
      .filter(Boolean);
    const io = new IntersectionObserver(
      (voci) => {
        voci.forEach((v) => {
          if (v.isIntersecting) setAttiva(v.target.id);
        });
      },
      { rootMargin: '-28% 0px -60% 0px' },
    );
    sezioni.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const nav = navRef.current;
    const el = attiva && linkRefs.current[attiva];
    if (nav && el) {
      nav.scrollTo({
        left: el.offsetLeft - nav.clientWidth / 2 + el.clientWidth / 2,
        behavior: 'smooth',
      });
    }
  }, [attiva]);

  return (
    <div className="sticky top-[4.6rem] z-30 py-3 md:top-[5.25rem]">
      <div className="editorial-container">
        <nav
          ref={navRef}
          aria-label="Categorie di trattamenti"
          className="flex items-center gap-1.5 overflow-x-auto rounded-full border border-accent-200/75 bg-paper/85 p-1.5 shadow-[0_14px_34px_-18px_rgba(75,40,54,0.3)] backdrop-blur-xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:justify-center"
        >
          {categorieNav.map((c) => {
            const id = c.href.slice(1);
            const active = attiva === id;
            return (
              <a
                key={id}
                href={c.href}
                ref={(el) => (linkRefs.current[id] = el)}
                aria-current={active ? 'true' : undefined}
                className={`shrink-0 rounded-full px-4 py-3 text-xs font-medium tracking-[0.04em] transition-all duration-300 ease-[var(--ease-expo)] md:text-[0.84rem] ${
                  active
                    ? 'bg-[linear-gradient(150deg,var(--color-accent-600),var(--color-accent-700))] text-white shadow-[0_8px_18px_-8px_rgba(143,68,89,0.6)]'
                    : 'text-ink-muted hover:bg-white/80 hover:text-deep'
                }`}
              >
                {c.label}
              </a>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

function Voce({ v, delay = 0 }) {
  const waHref = `${contatti.whatsapp}?text=${encodeURIComponent(
    `Ciao Les Folies! Vorrei prenotare o avere informazioni su: ${v.titolo}.`,
  )}`;

  return (
    <article
      data-reveal="up"
      data-delay={delay}
      className="spotlight-card group flex flex-col justify-between gap-4 rounded-[1.5rem] border border-accent-200/70 bg-white/80 p-6 transition-all duration-300 ease-[var(--ease-expo)] hover:-translate-y-0.5 hover:border-accent-300 hover:bg-white hover:shadow-[var(--shadow-editorial)] sm:flex-row sm:items-center sm:gap-8"
    >
      <div className="min-w-0 flex-1">
        <h3 className="font-display text-[1.6rem] leading-snug text-deep transition-colors duration-300 group-hover:text-accent-700">
          {v.titolo}
        </h3>
        <p className="mt-1.5 text-[0.94rem] leading-relaxed text-ink-muted">{v.desc}</p>
        <div className="mt-3.5 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-200/80 bg-accent-50/75 px-3 py-0.5 text-xs font-medium text-accent-700">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-3">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" strokeLinecap="round" />
            </svg>
            {v.durata}
          </span>
          {v.nota && (
            <span className="rounded-full border border-gold/40 bg-gold-light/25 px-3 py-0.5 text-xs font-medium text-deep">
              {v.nota}
            </span>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-between gap-4 border-t border-accent-100 pt-3 sm:flex-col sm:items-end sm:border-t-0 sm:pt-0">
        <div className="flex items-baseline gap-1">
          {v.prezzoDa && (
            <span className="text-xs font-medium uppercase tracking-wider text-ink-muted">da</span>
          )}
          <span className="font-display text-[2rem] leading-none text-deep tabular-nums">{v.prezzo}</span>
        </div>

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1 rounded-full border border-accent-200 bg-accent-50/70 px-4 text-sm font-medium text-accent-700 transition-all duration-300 hover:border-accent-600 hover:bg-accent-600 hover:text-white"
        >
          <span>Prenota</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}

export default function Servizi() {
  return (
    <>
      <PageMeta
        title="Servizi e prezzi · Les Folies Jesolo"
        description="Trattamenti viso e corpo, ricostruzione unghie, trucco semipermanente Biotek, extension ciglia ed epilazione a Lido di Jesolo. Durata e prezzi di ogni trattamento."
      />

      <PageHero
        kicker="Listino & Percorsi"
        title={
          <>
            Trattamenti e <em>prezzi</em>
          </>
        }
        lead="Ogni trattamento indica durata e prezzo. Per i percorsi più personali, come il trucco semipermanente, la ricostruzione e l'epilazione laser, il prezzo si definisce dopo la consulenza, che è sempre gratuita."
      />

      <section className="relative pt-6 pb-24">
        <CatNav />

        <div className="editorial-container mt-8 space-y-20 md:mt-12 md:space-y-28">
          {categorie.map((c, catIdx) => (
            <section
              key={c.id}
              id={c.id}
              aria-labelledby={c.titleId}
              className="scroll-mt-36 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12"
            >
              {/* Sticky Intro Column */}
              <div className="lg:sticky lg:top-36 lg:col-span-4">
                <div
                  data-reveal="scale"
                  className="group overflow-hidden rounded-[1.5rem] border border-accent-200/75 bg-paper-warm shadow-[var(--shadow-editorial)]"
                >
                  <div className="aspect-[16/10] overflow-hidden lg:aspect-[4/3]">
                    <FallbackImg
                      src={c.foto.src}
                      alt={c.foto.alt}
                      fallback={c.foto.fallback}
                      loading="eager"
                      className="size-full object-cover transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-105"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-accent-600">
                      Categoria
                    </span>
                    <span className="text-xs text-ink-muted">{c.voci.length} trattamenti</span>
                  </div>
                  <h2
                    id={c.titleId}
                    data-reveal="up"
                    className="mt-1.5 font-display text-[clamp(2.2rem,3.6vw,3rem)] leading-[1.05] text-deep"
                  >
                    {c.titolo}
                  </h2>
                  <p data-reveal="up" data-delay="60" className="mt-3 text-[0.96rem] leading-relaxed text-ink-muted">
                    {c.intro}
                  </p>
                </div>
              </div>

              {/* Treatments List */}
              <div className="space-y-3.5 lg:col-span-8">
                {c.voci.map((v, i) => (
                  <Voce key={v.titolo} v={v} delay={Math.min(i, 4) * 50} />
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="editorial-container mt-20">
          <div
            data-reveal="up"
            className="flex flex-col items-start justify-between gap-6 rounded-[1.5rem] border border-accent-200/75 bg-white/80 p-8 shadow-[var(--shadow-editorial)] md:flex-row md:items-center md:p-12"
          >
            <div className="max-w-xl">
              <h2 className="font-display text-3xl text-deep md:text-4xl">
                Hai dubbi su quale trattamento <em className="not-italic text-accent-600">scegliere</em>?
              </h2>
              <p className="mt-2 text-ink-muted">
                Scrivici su WhatsApp: Sandra ti aiuta a individuare il percorso più adatto alla tua pelle.
              </p>
            </div>
            <Button variant="primary" href={contatti.whatsappMsg} external>
              Chiedi una consulenza
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

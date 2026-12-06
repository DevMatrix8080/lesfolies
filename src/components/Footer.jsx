import { Link } from 'react-router-dom';
import { contatti, menu, orari } from '../data/site';

const linkCls =
  'u-link inline-block py-2.5 text-paper/70 transition-colors duration-500 hover:text-paper focus-visible:text-paper';
const h4Cls = 'mb-6 font-text text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-gold-light';

export default function Footer() {
  return (
    <footer
      id="contatti"
      className="relative isolate overflow-hidden rounded-t-[2.75rem] bg-deep-dark pt-24 text-paper md:pt-32 [&_:focus-visible]:outline-gold-light"
    >
      <div className="editorial-container relative z-10">
        <div className="mb-20 flex flex-col items-start justify-between gap-10 border-b border-paper/15 pb-16 lg:flex-row lg:items-end">
          <h2
            data-reveal="up"
            className="max-w-3xl font-display text-[clamp(2.6rem,6vw,5.2rem)] leading-[0.98] tracking-[-0.03em] text-paper"
          >
            Prenditi un'ora <em className="italic text-mist">per te.</em>
          </h2>
          <a
            data-reveal="up"
            data-delay="100"
            href={contatti.whatsappMsg}
            target="_blank"
            rel="noopener noreferrer"
            className="group/cta inline-flex items-center gap-4 rounded-full border border-gold-light px-8 py-5 text-[0.76rem] font-semibold uppercase tracking-[0.14em] text-gold-light transition-colors duration-500 ease-[var(--ease-expo)] hover:bg-gold-light hover:text-deep-dark"
          >
            Prenota su WhatsApp
            <span aria-hidden="true" className="transition-transform duration-500 group-hover/cta:translate-x-1">→</span>
          </a>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_1.1fr_1fr]">
          <div data-reveal="up" className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="font-display text-[2rem] italic tracking-[-0.02em] text-paper">
              Les Folies
            </Link>
            <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-paper/60">
              Centro estetico a Lido di Jesolo. Trattamenti su misura con cosmesi PNEI e trucco semipermanente
              certificato Biotek.
            </p>
            <div className="mt-7 flex items-center gap-6 text-[0.78rem] font-semibold uppercase tracking-[0.14em]">
              <a href={contatti.instagram} target="_blank" rel="noopener noreferrer" className="u-link py-2.5 text-paper/80 hover:text-paper">
                Instagram
              </a>
              <a href={contatti.facebook} target="_blank" rel="noopener noreferrer" className="u-link py-2.5 text-paper/80 hover:text-paper">
                Facebook
              </a>
            </div>
          </div>

          <div data-reveal="up" data-delay="70">
            <h4 className={h4Cls}>Esplora</h4>
            <ul className="flex flex-col gap-1.5 text-[0.95rem]">
              {menu.map((m) => (
                <li key={m.to}>
                  <Link to={m.to} className={linkCls}>
                    {m.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal="up" data-delay="140">
            <h4 className={h4Cls}>Dove siamo</h4>
            <ul className="flex flex-col gap-3 text-[0.95rem] text-paper/70">
              <li>
                <a
                  href="https://maps.google.com/?q=Piazza+Nicol%C3%B2+Tommaseo+2A+30016+Lido+di+Jesolo+VE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkCls}
                >
                  Piazza Nicolò Tommaseo, 2A
                  <br />
                  30016 Lido di Jesolo (VE)
                </a>
              </li>
              <li>
                <a href={contatti.telHref} className={linkCls}>
                  {contatti.telefono}
                </a>
              </li>
              <li>
                <a href={`mailto:${contatti.email}`} className={linkCls}>
                  {contatti.email}
                </a>
              </li>
            </ul>
          </div>

          <div data-reveal="up" data-delay="210" className="sm:col-span-2 lg:col-span-1">
            <h4 className={h4Cls}>Orari</h4>
            <ul className="flex flex-col text-[0.9rem]">
              {orari.map((o) => (
                <li key={o.giorno} className="flex items-center justify-between gap-4 border-b border-paper/10 py-2 last:border-0">
                  <span className="text-paper/60">{o.label}</span>
                  <span className={`tabular-nums ${o.ore === 'Chiuso' ? 'text-paper/65' : 'text-paper/90'}`}>{o.ore}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-2 border-t border-paper/15 py-6 text-xs tracking-wide text-paper/65 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 Les Folies di Sandra Bensi · P.IVA 04019240276</span>
          <span>Lido di Jesolo · Su appuntamento</span>
        </div>

        <div
          aria-hidden="true"
          className="select-none pb-6 text-center font-display text-[clamp(4.5rem,21vw,19rem)] italic leading-[0.85] tracking-[-0.045em] text-paper/[0.06]"
        >
          Les Folies
        </div>
      </div>
    </footer>
  );
}

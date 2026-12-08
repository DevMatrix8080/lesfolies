import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { contatti, menu } from '../data/site';

function BrandMark({ darkInk }) {
  return (
    <span className="inline-flex items-baseline gap-2 whitespace-nowrap">
      <span
        className={`font-display text-[1.7rem] italic leading-none tracking-[-0.02em] transition-colors duration-500 ${
          darkInk ? 'text-deep' : 'text-paper'
        }`}
      >
        Les Folies
      </span>
      <span
        className={`hidden text-sm transition-colors duration-300 sm:inline ${
          darkInk ? 'text-accent-700' : 'text-gold-light'
        }`}
      >
        Jesolo
      </span>
    </span>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const burgerRef = useRef(null);
  const firstLinkRef = useRef(null);
  const telRef = useRef(null);
  const skipFocus = useRef(true);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    if (skipFocus.current) {
      skipFocus.current = false;
      return;
    }
    if (open) firstLinkRef.current?.focus({ preventScroll: true });
    else burgerRef.current?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => () => document.body.classList.remove('menu-open'), []);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.matchMedia('(min-width: 768px)').matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const onMenuKeyDown = (e) => {
    if (e.key !== 'Tab' || !open) return;
    if (e.shiftKey && document.activeElement === firstLinkRef.current) {
      e.preventDefault();
      telRef.current?.focus();
    } else if (!e.shiftKey && document.activeElement === telRef.current) {
      e.preventDefault();
      firstLinkRef.current?.focus();
    }
  };

  // Ogni pagina parte da un hero chiaro: la barra usa sempre inchiostro scuro.
  const darkInk = true;

  return (
    <>
      <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-[2px] print:hidden">
        <div
          className="h-full origin-left bg-accent-500 transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <header
        id="header"
        data-state={scrolled ? 'scrolled' : 'top'}
        className="pointer-events-none fixed inset-x-0 top-0 z-[80] print:hidden"
      >
        <div
          className={`pointer-events-auto transition-[background-color,padding,border-color] duration-300 ease-[var(--ease-expo)] motion-reduce:transition-none ${
            open
              ? 'border-b border-transparent bg-transparent px-5 py-4 sm:px-8'
              : scrolled
                ? 'border-b border-ink/10 bg-paper/95 px-5 py-3 backdrop-blur-xl sm:px-8'
                : 'border-b border-transparent bg-transparent px-5 py-5 sm:px-8'
          }`}
        >
          <div className="mx-auto flex min-h-11 max-w-[80rem] items-center justify-between gap-4 lg:px-4">
            <Link to="/" aria-label="Les Folies, torna alla home" className="flex min-h-11 flex-none items-center">
              <BrandMark darkInk={darkInk} />
            </Link>

            <nav className="hidden items-center gap-9 md:flex lg:gap-12" aria-label="Navigazione principale">
              {menu.map((m) => (
                <NavLink
                  key={m.to}
                  to={m.to}
                  end={m.to === '/'}
                  className={({ isActive }) =>
                    `relative py-2 text-sm font-medium transition-colors duration-500 ${
                      isActive ? 'text-accent-600' : 'text-ink/70 hover:text-deep'
                    } after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-500 after:ease-[var(--ease-expo)] after:content-[''] ${
                      isActive ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
                    }`
                  }
                >
                  {m.label}
                </NavLink>
              ))}

              <a
                href={contatti.whatsappMsg}
                target="_blank"
                rel="noopener noreferrer"
                className={`group/cta inline-flex h-11 items-center rounded-full gap-2 border px-5 text-sm font-medium transition-[color,background-color,border-color,transform,opacity] duration-500 ease-[var(--ease-expo)] active:scale-95 ${
                  'border-deep bg-deep text-paper hover:border-accent-600 hover:bg-accent-600'
                }`}
              >
                Prenota
              </a>
            </nav>

            <button
              ref={burgerRef}
              type="button"
              aria-label={open ? 'Chiudi il menu' : 'Apri il menu'}
              aria-expanded={open}
              aria-controls="mobileMenu"
              onClick={() => setOpen((o) => !o)}
              className={`relative z-[85] inline-flex size-11 shrink-0 cursor-pointer flex-col items-center justify-center gap-[6px] transition-colors duration-500 active:scale-90 md:hidden ${
                darkInk ? 'text-deep' : 'text-paper'
              }`}
            >
              <span className={`block h-px w-6 bg-current transition-transform duration-500 ease-[var(--ease-expo)] ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
              <span className={`block h-px w-6 bg-current transition-transform duration-500 ease-[var(--ease-expo)] ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobileMenu"
        aria-hidden={!open}
        onKeyDown={onMenuKeyDown}
        className={`fixed inset-0 z-[75] print:hidden ${open ? 'visible' : 'invisible [transition:visibility_0s_linear_.4s]'}`}
      >
        <div
          role="dialog"
          aria-label="Menu di navigazione"
          className={`absolute inset-0 flex h-dvh w-full flex-col overflow-y-auto bg-paper px-6 pt-28 pb-8 transition-opacity duration-300 ease-[var(--ease-expo)] ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <nav aria-label="Navigazione mobile" className="flex flex-col">
            {menu.map((m, i) => {
              const current = m.to === '/' ? pathname === '/' : pathname === m.to;
              return (
                <Link
                  key={m.to}
                  to={m.to}
                  ref={i === 0 ? firstLinkRef : undefined}
                  aria-current={current ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                  style={open ? { transitionDelay: `${100 + i * 40}ms` } : undefined}
                  className={`flex items-center border-b border-ink/10 py-4 font-display text-[clamp(2rem,9vw,2.75rem)] leading-none tracking-[-0.02em] transition-[color,transform,opacity] duration-300 ease-[var(--ease-expo)] ${
                    open ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                  } ${current ? 'text-accent-600' : 'text-deep'}`}
                >
                  {m.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-auto flex flex-col gap-3 pt-10">
            <a
              href={contatti.whatsappMsg}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center justify-center rounded-full bg-deep px-6 text-sm font-medium text-paper"
            >
              Scrivici su WhatsApp
            </a>
            <div className="flex flex-col gap-0.5 pt-3 text-sm text-ink-muted">
              <a ref={telRef} href={contatti.telHref} className="py-3 text-base font-semibold text-accent-700">
                {contatti.telefono}
              </a>
              <span>{contatti.indirizzoCorto}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

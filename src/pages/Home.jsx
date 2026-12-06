import { useState } from 'react';
import PageMeta from '../components/PageMeta';
import Button from '../components/Button';
import Stars from '../components/Stars';
import FeaturesSection from '../components/FeaturesSection';
import FeatureCard from '../components/FeatureCard';
import SectionHead from '../components/SectionHead';
import ServiceCard from '../components/ServiceCard';
import AboutPhoto from '../components/AboutPhoto';
import ReviewsSlider from '../components/ReviewsSlider';
import FallbackImg from '../components/FallbackImg';
import { contatti } from '../data/site';

const svgProps = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '1.7', strokeLinecap: 'round', strokeLinejoin: 'round' };

const atelier = [
  {
    num: '01',
    title: 'Dal 1995',
    text: "Sandra lavora nell'estetica dal 1995 e ha voluto un salone raccolto, dove ci si sente ospiti.",
    icon: (
      <svg {...svgProps}>
        <circle cx="12" cy="8" r="6" />
        <path d="M8.5 13.5 7 22l5-3 5 3-1.5-8.5" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Cosmesi PNEI',
    text: 'Senza parabeni né petrolati, con ingredienti di origine naturale affini alla pelle.',
    icon: (
      <svg {...svgProps}>
        <path d="M12 22c5-2 8-6 8-11V5l-8-3-8 3v6c0 5 3 9 8 11z" />
        <path d="M12 8v6M9 11h6" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Colori Biotek',
    text: 'Coloranti certificati per il trucco semipermanente, con protocolli di igiene e monouso rigorosi.',
    icon: (
      <svg {...svgProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 3" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Prenoti in un minuto',
    text: 'Prenota online quando vuoi, anche a salone chiuso. Ti bastano un minuto e un numero di telefono.',
    icon: (
      <svg {...svgProps}>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
    ),
  },
];

const U = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const trattamenti = [
  {
    img: 'images/pulizia-viso-idratante-e-detossinante.jpg',
    fallback: U('photo-1570172619644-dfd03ed5d881'),
    alt: 'Pulizia viso idratante e detossinante',
    durata: '1h',
    category: 'Viso',
    group: 'viso',
    title: 'Pulizia viso idratante e detossinante',
    text: 'Consulenza e analisi della pelle, latte detergente, esfoliazione, estrazione delle impurità e crema idratante nutriente. Una pelle rigenerata, sana e luminosa.',
    prezzo: '50 €',
  },
  {
    img: 'images/pnei-cosmesi.jpg',
    fallback: U('photo-1570172619644-dfd03ed5d881'),
    alt: 'Trattamento viso personalizzato PNEI',
    durata: '1h',
    category: 'PNEI',
    group: 'viso',
    title: 'Trattamento viso personalizzato PNEI',
    text: 'Protocollo costruito sulla tua pelle con la neurocosmesi PNEI: peptidi, fosfolipidi e aloina agiscono in sinergia con sistema nervoso, endocrino e immunitario.',
    prezzo: '55 €',
  },
  {
    img: 'images/pressoterapia-rimodellante-LinfoDerm.jpg',
    fallback: U('photo-1519823551278-64ac92734fb1'),
    alt: 'Pressoterapia rimodellante LinfoDerm',
    durata: '30 min',
    category: 'Corpo',
    group: 'corpo',
    title: 'Pressoterapia rimodellante LinfoDerm',
    text: 'Gambali gonfiabili a pressioni differenziate agiscono sulla circolazione venosa e linfatica: effetto rimodellante, tonificante e drenante sui liquidi in eccesso.',
    prezzo: '40 €',
  },
  {
    img: U('photo-1604654894610-df63bc536371'),
    alt: 'Ricostruzione unghie in gel',
    durata: '1h 30min',
    category: 'Mani',
    group: 'sguardo-mani',
    title: 'Ricostruzione unghie in gel',
    text: 'Ricostruzione su misura con gel di qualità professionale: forma, lunghezza e finitura scelte insieme a te.',
    prezzo: '45 €',
    da: true,
  },
  {
    img: 'images/semipermanente-sopracciglia.jpg',
    fallback: U('photo-1512496015851-a90fb38ba796'),
    alt: 'Semipermanente sopracciglia',
    durata: '2h',
    category: 'Biotek',
    group: 'sguardo-mani',
    title: 'Semipermanente sopracciglia',
    text: 'Dermopigmentazione a pelo o effetto sfumato con coloranti certificati Biotek. Include consulenza sulla forma e ritocco di controllo.',
    prezzo: '250 €',
    da: true,
  },
  {
    img: U('photo-1700760933574-9f0f4ea9aa3b'),
    alt: 'Trattamento di epilazione laser su una gamba',
    durata: '45 min',
    category: 'Laser',
    group: 'corpo',
    title: 'Laser',
    text: 'Valutazione di fototipo, zona e numero di sedute necessarie, con apparecchiature di ultima generazione. Consulenza gratuita e senza impegno.',
    prezzo: '80 €',
    da: true,
  },
];

const pneiPillars = [
  {
    title: 'Complex PNEI',
    subtitle: 'Neurocosmesi attiva',
    detail: 'Peptidi, fosfolipidi e aloina in sinergia per dialogare con pelle, tono ed equilibrio cutaneo.',
  },
  {
    title: 'Senza parabeni',
    subtitle: 'Formule pulite',
    detail: 'Nessun petrolato né parabeni: selezioniamo solo formulazioni rispettose della barriera naturale.',
  },
  {
    title: 'Affinità cutanea',
    subtitle: 'Origine naturale',
    detail: 'Ingredienti biomimetici e attivi botanici che la pelle riconosce e assimila senza stress.',
  },
  {
    title: 'Biotek',
    subtitle: 'Pigmenti certificati',
    detail: 'Per il trucco semipermanente scegliamo esclusivamente pigmenti certificati Biotek ad alta stabilità.',
  },
];

const recensioni = [
  {
    testo:
      '“Accoglienza squisita e grande professionalità. Durante il trattamento ho ricevuto anche un massaggio alle mani in omaggio, un pensiero che si è fatto notare.”',
    autore: 'Cliente Espevia',
    fonte: 'Espevia',
  },
  {
    testo:
      '“Servizio impeccabile e grande disponibilità. Sono uscita rilassata e con la pelle davvero rigenerata.”',
    autore: 'Cliente Espevia',
    fonte: 'Espevia',
  },
  {
    testo:
      '“Sopracciglia perfette, forma studiata sul mio viso e risultato naturalissimo. Non potevo chiedere di meglio.”',
    autore: 'Cliente verificata',
    fonte: 'Google',
  },
  {
    testo:
      '“Ambiente curato e rilassante, Sandra mette subito a proprio agio. La pulizia viso ha trasformato la mia pelle.”',
    autore: 'Cliente verificata',
    fonte: 'Google',
  },
  {
    testo:
      '“Unghie impeccabili anche dopo settimane. Precisione e gusto nei dettagli, tornerò sicuramente.”',
    autore: 'Cliente verificata',
    fonte: 'Google',
  },
];

const marqueeItems = [
  'Cosmesi PNEI',
  'Pigmenti Certificati Biotek',
  'Pressoterapia LinfoDerm',
  'Consulenza su misura',
  'Piazza Nicolò Tommaseo · Jesolo',
  'Dal 1995 nel benessere',
];

const categorieHome = [
  { id: 'viso', label: 'Viso & PNEI', img: 'images/pulizia-viso-idratante-e-detossinante.jpg', fallback: trattamenti[0].fallback, alt: 'Pulizia viso idratante' },
  { id: 'corpo', label: 'Corpo & Laser', img: 'images/pressoterapia-rimodellante-LinfoDerm.jpg', fallback: trattamenti[2].fallback, alt: 'Pressoterapia rimodellante' },
  { id: 'sguardo-mani', label: 'Mani & Sguardo', img: 'images/semipermanente-sopracciglia.jpg', fallback: trattamenti[4].fallback, alt: 'Semipermanente sopracciglia' },
];

export default function Home() {
  const [filtro, setFiltro] = useState('tutti');
  const [activePnei, setActivePnei] = useState(0);
  const scegliCategoria = (id) => {
    setFiltro(id);
    document.getElementById('servizi')?.scrollIntoView({ behavior: 'smooth' });
  };

  const trattamentiVisibili =
    filtro === 'tutti' ? trattamenti : trattamenti.filter((t) => t.group === filtro);

  return (
    <>
      <PageMeta
        title="Les Folies · Centro estetico a Lido di Jesolo"
        description="Centro estetico a Lido di Jesolo: trucco semipermanente certificato Biotek, ricostruzione unghie in gel, trattamenti viso e corpo con cosmesi PNEI. Prenota online."
      />

      {/* HERO */}
      <section className="editorial-container pt-28 pb-12 md:pt-36 md:pb-20">
        <div className="grid overflow-hidden rounded-[2.75rem] bg-accent-100 lg:grid-cols-12">
          <div className="relative min-h-[24rem] overflow-hidden lg:col-span-6 lg:min-h-[40rem]">
            <img
              fetchPriority="high"
              decoding="async"
              src="https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&w=1400&q=85"
              alt="Dettaglio di un trattamento estetico da Les Folies"
              className="absolute inset-0 size-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center gap-8 px-7 py-14 sm:px-12 lg:col-span-6 lg:px-16">
            <p className="animate-hero-in inline-flex items-center gap-4 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-accent-600">
              <span className="h-px w-10 bg-accent-500" aria-hidden="true" />
              Centro estetico · Lido di Jesolo
            </p>

            <h1 className="font-display text-[clamp(3.2rem,5.6vw,5.2rem)] leading-[0.98] tracking-[-0.035em] text-deep">
              <span className="line"><span style={{ '--d': '150ms' }}>Estetica</span></span>
              <span className="line"><span style={{ '--d': '230ms' }}>su misura</span></span>
              <span className="line"><span style={{ '--d': '310ms' }}>a <em className="italic text-accent-600">Jesolo</em></span></span>
            </h1>

            <p style={{ animationDelay: '650ms' }} className="animate-hero-in max-w-md text-[1.08rem] leading-relaxed text-ink-muted">
              Trucco semipermanente, unghie in gel e trattamenti viso e corpo con cosmesi PNEI. Ogni percorso nasce
              da una consulenza, mai da un listino.
            </p>

            <div style={{ animationDelay: '800ms' }} className="animate-hero-in flex flex-wrap items-center gap-4">
              <Button variant="primary" href={contatti.whatsappMsg} external>Prenota su WhatsApp</Button>
              <Button variant="outline" to="/servizi">Scopri i trattamenti</Button>
            </div>

            <div style={{ animationDelay: '1000ms' }} className="animate-hero-in flex items-center gap-3 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-deep">
              <Stars />
              <span>5,0 · Google &amp; Espevia</span>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div aria-hidden="true" className="marquee-wrap overflow-hidden bg-accent-600 py-5 text-paper">
        <div className="animate-marquee flex w-max items-center gap-12 whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-12 font-display text-[1.7rem] italic tracking-[-0.01em]">
              <span>{item}</span>
              <span className="text-gold-light">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* CATEGORIE */}
      <section className="editorial-container py-16 md:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-4 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-accent-600">Trova il tuo percorso</p>
            <h2 className="font-display text-[clamp(2.4rem,4.6vw,3.8rem)] leading-[1] tracking-[-0.03em] text-deep">
              Il trattamento giusto, <em className="not-italic text-accent-600">per te</em>
            </h2>
          </div>
          <a href="#servizi" className="u-link inline-flex min-h-11 items-center text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-deep">Tutti i servizi →</a>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {categorieHome.map((c) => (
            <a
              key={c.id}
              href="#servizi"
              onClick={(e) => { e.preventDefault(); scegliCategoria(c.id); }}
              className="group relative isolate block aspect-[4/5] overflow-hidden rounded-[2rem] bg-accent-100 md:aspect-[3/4]"
            >
              <FallbackImg src={c.img} alt={c.alt} fallback={c.fallback} loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-[1400ms] ease-[var(--ease-expo)] group-hover:scale-[1.04]" />
              <span className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-full bg-paper px-6 py-4 font-text text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-deep">
                {c.label}
                <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1">→</span>
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* FILOSOFIA */}
      <section className="editorial-container pb-16 md:pb-24">
        <div className="grid overflow-hidden rounded-[2.75rem] bg-accent-50 lg:grid-cols-2">
          <div className="flex flex-col justify-center gap-6 px-7 py-14 sm:px-12 lg:px-16">
            <p className="text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-accent-600">La nostra filosofia</p>
            <h2 className="font-display text-[clamp(2.6rem,4.8vw,4.2rem)] leading-[1] tracking-[-0.03em] text-deep">
              Cura semplice. <em className="not-italic text-accent-600">Risultati</em> che si vedono.
            </h2>
            <p className="max-w-md text-[1.02rem] leading-relaxed text-ink-muted">
              Nessun protocollo standard: ogni trattamento parte da una consulenza e da ciò che la tua pelle ti chiede davvero.
            </p>
            <div className="pt-2">
              <Button variant="primary" to="/chi-siamo">La nostra storia</Button>
            </div>
          </div>
          <div className="relative min-h-[22rem] overflow-hidden lg:min-h-full">
            <img src="images/atelier-interior.jpg" alt="Interno caldo e rilassante del centro estetico Les Folies a Lido di Jesolo" loading="lazy" className="absolute inset-0 size-full object-cover" />
          </div>
        </div>
      </section>

      {/* ATELIER */}
      <FeaturesSection
        titleId="atelier-title"
        kicker=""
        title={
          <>
            La bellezza, <em>fatta con cura.</em>
          </>
        }
      >
        {atelier.map((f, idx) => (
          <FeatureCard key={f.num} num={f.num} icon={f.icon} title={f.title} delay={idx * 70}>
            {f.text}
          </FeatureCard>
        ))}
      </FeaturesSection>

      {/* TRATTAMENTI */}
      <section className="relative bg-veil py-24 md:py-36" id="servizi">
        <div className="editorial-container">
          <SectionHead
            occhiello="I nostri trattamenti"
            title={
              <>
                Scelti insieme, <em>su di te</em>
              </>
            }
            sottotitolo="Dalla ricostruzione unghie al trucco semipermanente, dai rituali corpo alla cura del viso: ogni trattamento parte da una consulenza per capire di cosa ha davvero bisogno la tua pelle."
          />

          {filtro !== 'tutti' && (
            <div className="mb-10 flex justify-center">
              <button
                type="button"
                onClick={() => setFiltro('tutti')}
                className="u-link min-h-11 cursor-pointer text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-deep"
              >
                ← Mostra tutti i percorsi
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {trattamentiVisibili.map((t, i) => (
              <ServiceCard
                key={`${filtro}-${t.title}`}
                img={t.img}
                alt={t.alt}
                fallback={t.fallback}
                durata={t.durata}
                category={t.category}
                title={t.title}
                prezzo={t.prezzo}
                da={t.da}
                delay={i * 45}
                animateIn
              >
                {t.text}
              </ServiceCard>
            ))}
          </div>

          <div data-reveal="up" className="mt-12 flex justify-center">
            <Button variant="outline" to="/servizi">
              Tutti i servizi e i prezzi
            </Button>
          </div>
        </div>
      </section>

      {/* CHI SIAMO */}
      <section className="py-24 md:py-36" id="chi-siamo">
        <div className="editorial-container">
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-5">
              <AboutPhoto
                src="images/atelier-interior.jpg"
                alt="Interno caldo e rilassante del centro estetico Les Folies a Lido di Jesolo"
                badge={{ anno: '1995', testo: 'nel settore estetico' }}
              />
            </div>

            <div className="lg:col-span-7">
              <p data-reveal="up" className="mb-5 inline-flex items-center gap-4 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-accent-600">
                <span className="h-px w-8 bg-accent-500" aria-hidden="true" />
                Chi siamo
              </p>

              <h2
                data-reveal="up"
                data-delay="60"
                className="font-display text-[clamp(3rem,6.4vw,5.6rem)] leading-[0.98] tracking-[-0.035em] text-deep"
              >
                Sandra <em className="italic text-accent-600">Bensi</em>
              </h2>

              <div className="mt-8 max-w-xl space-y-5 text-[1.05rem] leading-relaxed text-ink-muted">
                <p data-reveal="up" data-delay="120">
                  Les Folies è un piccolo centro estetico a Lido di Jesolo, nato attorno a un'idea semplice: il
                  benessere di chi entra viene prima del trattamento che ha prenotato.
                </p>
                <p data-reveal="up" data-delay="170">
                  Sandra lavora nell'estetica dal 1995 e ha costruito il salone scegliendo apparecchiature di ultima
                  generazione e cosmetici che rispettano la pelle. Nessun protocollo uguale per tutte: si parte sempre
                  da una consulenza.
                </p>
              </div>

              <blockquote
                data-reveal="up"
                data-delay="210"
                className="mt-10 max-w-xl border-l-2 border-accent-500 pl-6 font-display text-[1.7rem] italic leading-[1.25] tracking-[-0.01em] text-deep"
              >
                “Nessun protocollo standard: ogni pelle ha una storia, un ritmo e un bisogno preciso.”
              </blockquote>

              <div data-reveal="up" data-delay="250" className="mt-10">
                <Button variant="outline" to="/chi-siamo">
                  La nostra storia
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PNEI */}
      <section className="relative isolate overflow-hidden bg-deep py-24 text-paper md:py-36">
        <div className="editorial-container">
          <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-7">
              <p data-reveal="up" className="mb-5 inline-flex items-center gap-4 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-gold-light">
                <span className="h-px w-8 bg-gold-light/60" aria-hidden="true" />
                I prodotti che scegliamo
              </p>

              <h2
                data-reveal="up"
                data-delay="60"
                className="font-display text-[clamp(3rem,6.4vw,5.6rem)] leading-[0.98] tracking-[-0.035em] text-paper"
              >
                Cosmesi <em className="italic text-mist">PNEI</em>
              </h2>

              <div className="mt-8 max-w-xl space-y-4 text-[1.03rem] leading-relaxed text-paper/70">
                <p data-reveal="up" data-delay="110">
                  PNEI sta per psiconeuroendocrinoimmunologia: la scienza che studia il legame fra psiche, sistema
                  nervoso, endocrino e immunitario. Sono neurocosmetici che agiscono sull'inestetismo e, insieme, sul
                  modo in cui ci si sente.
                </p>
                <p data-reveal="up" data-delay="150">
                  Formulati con ingredienti di origine naturale affini alla pelle, senza parabeni e senza petrolati.
                  Per il trucco semipermanente usiamo invece coloranti certificati Biotek.
                </p>
              </div>

              <div className="mt-12 border-t border-paper/15">
                {pneiPillars.map((item, idx) => {
                  const isActive = activePnei === idx;
                  return (
                    <div key={item.title} data-reveal="up" data-delay={180 + idx * 50} className="border-b border-paper/15">
                      <button
                        type="button"
                        onClick={() => setActivePnei(idx)}
                        aria-expanded={isActive}
                        aria-controls={`pnei-${idx}`}
                        className="group flex w-full cursor-pointer items-baseline justify-between gap-6 py-6 text-left"
                      >
                        <span className="flex items-baseline gap-5">
                          <span className="font-display text-lg italic text-gold-light/70">0{idx + 1}</span>
                          <b
                            className={`font-display text-[clamp(1.7rem,3vw,2.3rem)] font-normal tracking-[-0.02em] transition-colors duration-500 ${
                              isActive ? 'text-paper' : 'text-paper/55 group-hover:text-paper'
                            }`}
                          >
                            {item.title}
                          </b>
                        </span>
                        <span className="hidden text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-gold-light sm:block">
                          {item.subtitle}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`text-xl text-gold-light transition-transform duration-500 ease-[var(--ease-expo)] ${isActive ? 'rotate-45' : ''}`}
                        >
                          +
                        </span>
                      </button>
                      <div
                        id={`pnei-${idx}`}
                        inert={!isActive}
                        className={`grid transition-[grid-template-rows] duration-700 ease-[var(--ease-expo)] ${
                          isActive ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                        }`}
                      >
                        <p className="overflow-hidden pl-11 text-[0.98rem] leading-relaxed text-paper/65">
                          <span className="block pb-6">{item.detail}</span>
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:sticky lg:top-28 lg:col-span-5">
              <div data-reveal="scale" data-parallax className="group aspect-[4/5] overflow-hidden rounded-[2.75rem] bg-deep-dark">
                <FallbackImg
                  src="images/pnei-cosmesi.jpg"
                  alt="Flaconi di neurocosmesi PNEI su pietra naturale"
                  className="size-full scale-[1.12] object-cover transition-transform duration-[1600ms] ease-[var(--ease-expo)] group-hover:scale-[1.16]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RECENSIONI */}
      <section className="py-24 md:py-36">
        <div className="editorial-container">
          <SectionHead
            occhiello="Dicono di noi"
            title={
              <>
                Le parole delle <em>clienti</em>
              </>
            }
          />
          <ReviewsSlider reviews={recensioni} />
          <div data-reveal="up" className="mt-12 flex items-center justify-center gap-3 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-deep">
            <Stars />
            <span>5,0 su Google · accoglienza e professionalità</span>
          </div>
        </div>
      </section>

    </>
  );
}

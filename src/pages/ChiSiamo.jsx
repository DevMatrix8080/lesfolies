import PageMeta from '../components/PageMeta';
import PageHero from '../components/PageHero';
import AboutPhoto from '../components/AboutPhoto';
import FeaturesSection from '../components/FeaturesSection';
import FeatureCard from '../components/FeatureCard';
import SectionHead from '../components/SectionHead';
import Button from '../components/Button';
import { contatti } from '../data/site';

const svgProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: '1.7',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

const credenze = [
  {
    num: '01',
    title: 'Prima la persona',
    text: 'Ogni percorso comincia con una consulenza: capire la pelle e le abitudini di chi abbiamo davanti conta più del trattamento a listino.',
    icon: (
      <svg {...svgProps}>
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Formule pulite',
    text: 'Cosmesi PNEI senza parabeni né petrolati, con ingredienti di origine naturale affini alla pelle.',
    icon: (
      <svg {...svgProps}>
        <path d="M12 2.7s6 6.2 6 10.8a6 6 0 0 1-12 0C6 8.9 12 2.7 12 2.7z" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Materiali certificati',
    text: 'Per il trucco semipermanente usiamo coloranti Biotek, con protocolli di igiene e monouso rigorosi.',
    icon: (
      <svg {...svgProps}>
        <path d="M12 22c5-2 8-6 8-11V5l-8-3-8 3v6c0 5 3 9 8 11z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Tecnologia aggiornata',
    text: 'Apparecchiature di ultima generazione per epilazione laser, pressoterapia e trattamenti viso.',
    icon: (
      <svg {...svgProps}>
        <rect x="5" y="5" width="14" height="14" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />
      </svg>
    ),
  },
];

const team = [
  {
    sigla: 'SB',
    nome: 'Sandra Bensi',
    ruolo: 'Titolare · Dal 1995 nel settore estetico',
    testo:
      'Titolare di Les Folies, nel settore estetico dal 1995. Specializzata in trucco semipermanente con coloranti certificati Biotek e in trattamenti viso e corpo personalizzati con cosmesi PNEI.',
  },
  {
    sigla: 'LF',
    nome: 'Accoglienza su misura',
    ruolo: 'Ricevimento su appuntamento',
    testo:
      'Ogni seduta è dedicata a una sola ospite alla volta, in un ambiente silenzioso e curato in Piazza Nicolò Tommaseo, per ascoltare le esigenze della pelle senza fretta.',
  },
];

export default function ChiSiamo() {
  return (
    <>
      <PageMeta
        title="Chi siamo · Les Folies Jesolo"
        description="Les Folies è il centro estetico di Sandra Bensi a Lido di Jesolo: trattamenti su misura con cosmesi PNEI e trucco semipermanente certificato Biotek."
      />

      <PageHero
        kicker="La nostra storia · Lido di Jesolo"
        title={
          <>
            Un piccolo centro estetico,
            <br />
            <em>molta cura</em>
          </>
        }
        lead="Les Folies si trova in Piazza Nicolò Tommaseo, a due passi dal lungomare di Lido di Jesolo. È lo spazio di Sandra Bensi, che nell'estetica lavora dal 1995 e ha voluto un salone raccolto, dove ci si sente ospiti e non clienti in fila."
      />

      {/* COME LAVORIAMO */}
      <section className="py-20 md:py-28">
        <div className="editorial-container">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <AboutPhoto
                src="images/chi-siamo-ritual.jpg"
                alt="Rituale di benessere con oli botanici e quarzo rosa da Les Folies"
                caption="Rituali su misura · Jesolo"
              />
            </div>

            <div className="lg:col-span-7">
              <p
                data-reveal="up"
                className="mb-3 inline-flex items-center gap-3 font-text text-[0.78rem] font-medium uppercase tracking-[0.14em] text-accent-600"
              >
                <span className="h-px w-6 bg-accent-400/70" aria-hidden="true" />
                Il metodo
              </p>

              <h2
                data-reveal="up"
                data-delay="60"
                className="font-display text-[clamp(2.5rem,5vw,4.1rem)] leading-[1.03] tracking-[-0.02em] text-deep"
              >
                Come <em className="not-italic text-accent-600">lavoriamo</em>
              </h2>

              <div className="mt-6 space-y-5 text-[1.03rem] leading-relaxed text-ink-muted">
                <p data-reveal="up" data-delay="110">
                  Non esistono protocolli uguali per tutte. Prima di ogni trattamento viso o corpo dedichiamo tempo
                  all'analisi della pelle e a capire cosa serve davvero: a volte è un percorso, a volte basta un gesto.
                </p>
                <p data-reveal="up" data-delay="155">
                  Sul trucco semipermanente lavoriamo con la stessa logica. Si studia la forma insieme, si sceglie il
                  pigmento in base all'incarnato e si mette in conto il ritocco di controllo: un semipermanente
                  riuscito è quello che non si nota.
                </p>
                <p data-reveal="up" data-delay="200">
                  Le apparecchiature, dal laser alla pressoterapia LinfoDerm, sono uno strumento e non il centro del
                  discorso. Il risultato dipende da come vengono usate.
                </p>
              </div>

              <div data-reveal="up" data-delay="240" className="mt-8 flex flex-wrap gap-3.5">
                <Button variant="primary" to="/servizi">
                  Esplora i trattamenti
                </Button>
                <Button variant="outline" href={contatti.whatsappMsg} external>
                  Prenota una consulenza
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CREDENZE */}
      <FeaturesSection
        titleId="credenze-title"
        kicker="IN COSA CREDIAMO"
        title={
          <>
            Quattro cose <em>non negoziabili</em>
          </>
        }
      >
        {credenze.map((c, i) => (
          <FeatureCard key={c.num} num={c.num} icon={c.icon} title={c.title} delay={i * 70}>
            {c.text}
          </FeatureCard>
        ))}
      </FeaturesSection>

      {/* TEAM */}
      <section className="py-16 pb-24 md:py-24">
        <div className="editorial-container">
          <SectionHead
            occhiello="Il team"
            title={
              <>
                Chi ti <em>accoglie</em>
              </>
            }
          />
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
            {team.map((m, idx) => (
              <article
                key={m.sigla}
                data-reveal="up"
                data-delay={idx * 80}
                className="spotlight-card flex flex-col gap-5 rounded-[1.5rem] border border-accent-200/75 bg-white/80 p-8 shadow-[var(--shadow-editorial)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent-300 hover:bg-white"
              >
                <div className="flex items-center gap-4">
                  <div
                    aria-hidden="true"
                    className="grid size-16 flex-none place-items-center rounded-[1.5rem] bg-[linear-gradient(145deg,var(--color-accent-500),var(--color-deep))] font-display text-2xl italic text-white shadow-[0_12px_24px_-12px_rgba(143,68,89,0.6)]"
                  >
                    {m.sigla}
                  </div>
                  <div>
                    <h3 className="font-display text-[1.9rem] leading-none text-deep">{m.nome}</h3>
                    <p className="mt-1.5 text-xs font-medium uppercase tracking-[0.14em] text-accent-600">
                      {m.ruolo}
                    </p>
                  </div>
                </div>
                <p className="text-[0.96rem] leading-relaxed text-ink-muted">{m.testo}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

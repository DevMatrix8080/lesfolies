import { useMemo } from 'react';
import PageMeta from '../components/PageMeta';
import PageHero from '../components/PageHero';
import Button from '../components/Button';
import { contatti, orari } from '../data/site';

const svgProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: '1.7',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

const vie = [
  {
    href: contatti.telHref,
    label: 'Telefono',
    valore: contatti.telefono,
    testo: 'Se siamo con una cliente, richiamiamo appena possibile.',
    icon: (
      <svg {...svgProps}>
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z" />
      </svg>
    ),
  },
  {
    href: contatti.whatsappMsg,
    external: true,
    label: 'WhatsApp',
    valore: 'Scrivici un messaggio',
    testo: 'Il modo più rapido per una domanda veloce.',
    icon: (
      <svg {...svgProps}>
        <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l1.9-5.4A8.4 8.4 0 1 1 21 11.5z" />
      </svg>
    ),
  },
  {
    href: `mailto:${contatti.email}`,
    label: 'Email',
    valore: contatti.email,
    testo: 'Per preventivi e informazioni dettagliate.',
    icon: (
      <svg {...svgProps}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
  },
];

const MAPS_LINK =
  'https://maps.google.com/?q=Piazza+Nicol%C3%B2+Tommaseo+2A+30016+Lido+di+Jesolo+VE';
const MAPS_EMBED =
  'https://maps.google.com/maps?q=Piazza%20Nicol%C3%B2%20Tommaseo%2C%202A%2C%2030016%20Lido%20di%20Jesolo%20VE&output=embed';

function getRomaStatus() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Europe/Rome',
  }).formatToParts(now);

  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  const giorno = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }[map.weekday];
  const minutes = Number(map.hour) * 60 + Number(map.minute);

  const schedule = orari.find((o) => o.giorno === giorno);
  if (!schedule || schedule.ore === 'Chiuso') {
    return { giorno, aperto: false, label: 'Oggi chiuso' };
  }

  const [startStr, endStr] = schedule.ore.split('–').map((s) => s.trim());
  const toMin = (hhmm) => {
    const [h, m] = hhmm.split(':').map(Number);
    return h * 60 + m;
  };
  const aperto = minutes >= toMin(startStr) && minutes < toMin(endStr);
  return {
    giorno,
    aperto,
    label: aperto ? `Aperto ora · Oggi ${schedule.ore}` : `Chiuso ora · Oggi ${schedule.ore}`,
  };
}

export default function Contatti() {
  const status = useMemo(getRomaStatus, []);

  return (
    <>
      <PageMeta
        title="Contatti · Les Folies Jesolo"
        description="Les Folies, Piazza Nicolò Tommaseo 2A, Lido di Jesolo (VE). Telefono, WhatsApp, orari di apertura e indicazioni per raggiungerci."
      />

      <PageHero
        kicker="Contatti & Orari"
        title={
          <>
            Dove ci <em>trovi</em>
          </>
        }
        lead="Siamo in Piazza Nicolò Tommaseo, a Lido di Jesolo. Si lavora su appuntamento: scrivici, chiamaci o prenota direttamente online."
      />

      {/* QUICK CONTACT CARDS */}
      <section className="relative -mt-8 z-10 pb-12">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {vie.map((v, i) => (
              <a
                key={v.label}
                href={v.href}
                {...(v.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                data-reveal="up"
                data-delay={i * 70}
                className="spotlight-card group flex flex-col rounded-[2rem] border border-accent-200/80 bg-white/90 p-7 shadow-[var(--shadow-editorial)] backdrop-blur-md transition-[color,background-color,border-color,transform,opacity] duration-300 ease-[var(--ease-expo)] hover:-translate-y-1.5 hover:border-accent-400 hover:bg-white"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div className="grid size-12 place-items-center rounded-[2rem] border border-accent-200/70 bg-accent-50 text-accent-600 transition-[color,background-color,border-color,transform,opacity] duration-300 group-hover:border-transparent group-hover:bg-[linear-gradient(145deg,var(--color-accent-500),var(--color-accent-700))] group-hover:text-white [&_svg]:size-5">
                    {v.icon}
                  </div>
                  <span
                    aria-hidden="true"
                    className="text-accent-300 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent-600"
                  >
                    ↗
                  </span>
                </div>
                <span className="text-sm font-medium text-accent-600">
                  {v.label}
                </span>
                <strong className="mt-1.5 font-display text-[1.85rem] font-normal leading-tight text-deep break-words">
                  {v.valore}
                </strong>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{v.testo}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ADDRESS, SCHEDULE & MAP */}
      <section className="py-10 pb-24 md:py-14">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="flex flex-col gap-6 lg:col-span-5">
              {/* Address card */}
              <div
                data-reveal="up"
                className="rounded-[2rem] border border-accent-200/75 bg-white/85 p-7 shadow-[var(--shadow-editorial)] backdrop-blur-sm md:p-8"
              >
                <p className="text-sm font-medium text-accent-600">
                  Salone
                </p>
                <h2 className="mt-1 font-display text-3xl text-deep">Indirizzo</h2>
                <address className="mt-4 not-italic text-base leading-relaxed text-ink-muted">
                  Piazza Nicolò Tommaseo, 2A
                  <br />
                  30016 Lido di Jesolo (VE)
                </address>
                <div className="mt-6">
                  <Button variant="primary" href={MAPS_LINK} external>
                    Apri in Google Maps
                  </Button>
                </div>
              </div>

              {/* Hours card */}
              <div
                data-reveal="up"
                data-delay="80"
                className="rounded-[2rem] border border-accent-200/75 bg-white/85 p-7 shadow-[var(--shadow-editorial)] backdrop-blur-sm md:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-3xl text-deep">Orari</h2>
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${
                      status.aperto
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-accent-50 text-accent-700 border border-accent-200'
                    }`}
                  >
                    <span
                      className={`size-1.5 rounded-full ${
                        status.aperto ? 'bg-emerald-500' : 'bg-accent-500'
                      }`}
                    />
                    {status.label}
                  </span>
                </div>

                <ul className="mt-5 flex flex-col divide-y divide-accent-100 text-[0.95rem]">
                  {orari.map((o) => {
                    const isToday = o.giorno === status.giorno;
                    const isClosed = o.ore === 'Chiuso';
                    return (
                      <li
                        key={o.giorno}
                        className={`flex items-center justify-between py-3 ${
                          isToday ? 'font-medium text-accent-700' : isClosed ? 'text-ink-muted/60' : 'text-ink'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2">
                          {isToday && <span className="size-1.5 rounded-full bg-accent-500" aria-hidden="true" />}
                          <span>{o.label}</span>
                        </span>
                        <span className="tabular-nums">{o.ore}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Social pills */}
              <div data-reveal="up" data-delay="140" className="flex flex-wrap gap-3">
                <Button variant="outline" href={contatti.instagram} external>
                  Instagram
                </Button>
                <Button variant="outline" href={contatti.facebook} external>
                  Facebook
                </Button>
              </div>
            </div>

            {/* Map */}
            <div
              data-reveal="scale"
              className="min-h-[24rem] overflow-hidden rounded-[2rem] border border-accent-200/80 bg-paper-warm shadow-[var(--shadow-editorial)] lg:col-span-7 lg:min-h-[34rem]"
            >
              <iframe
                src={MAPS_EMBED}
                title="Mappa: Les Folies, Piazza Nicolò Tommaseo 2A, Lido di Jesolo"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="size-full min-h-[24rem] border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

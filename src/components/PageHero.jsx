export default function PageHero({ kicker = 'Les Folies · Lido di Jesolo', title, lead }) {
  return (
    <section className="relative isolate overflow-hidden rounded-b-[2.75rem] bg-veil pt-36 pb-20 text-deep md:pt-52 md:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-accent-300 animate-draw"
      />
      <div className="editorial-container relative z-10">
        <p className="animate-hero-in mb-8 inline-flex items-center gap-4 font-text text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-accent-600">
          <span className="h-px w-10 bg-accent-500" aria-hidden="true" />
          {kicker}
        </p>
        <h1 className="max-w-5xl font-display text-[clamp(3.2rem,8.4vw,7.4rem)] leading-[0.95] tracking-[-0.035em] text-deep [&_em]:not-italic [&_em]:text-accent-600">
          <span className="line">
            <span style={{ '--d': '100ms' }}>{title}</span>
          </span>
        </h1>
        {lead && (
          <p
            style={{ animationDelay: '420ms' }}
            className="animate-hero-in mt-10 max-w-2xl text-[1.1rem] leading-relaxed text-ink-muted md:text-[1.2rem]"
          >
            {lead}
          </p>
        )}
      </div>
    </section>
  );
}

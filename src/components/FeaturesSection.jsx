export default function FeaturesSection({ titleId, kicker, title, children }) {
  return (
    <section className="relative py-24 md:py-36" aria-labelledby={titleId}>
      <div className="editorial-container">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            {kicker && (
            <p
              data-reveal="up"
              className="mb-5 inline-flex items-center gap-4 font-text text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-accent-600"
            >
              <span className="h-px w-8 bg-accent-500" aria-hidden="true" />
              {kicker}
            </p>
            )}
            <h2
              id={titleId}
              data-reveal="up"
              data-delay="70"
              className="font-display text-[clamp(2.6rem,5.6vw,4.9rem)] leading-[1] tracking-[-0.03em] text-deep [&_em]:not-italic [&_em]:text-accent-600"
            >
              {title}
            </h2>
            <p data-reveal="up" data-delay="120" className="mt-6 max-w-sm text-[1.02rem] leading-relaxed text-ink-muted">
              Un salone intimo a Lido di Jesolo dove tempo, ascolto e competenza guidano ogni scelta.
            </p>
          </div>

          <div className="border-t border-ink/15 lg:col-span-7">{children}</div>
        </div>
      </div>
    </section>
  );
}

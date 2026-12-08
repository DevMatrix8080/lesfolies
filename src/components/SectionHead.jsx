export default function SectionHead({ occhiello, title, sottotitolo, align = 'center' }) {
  const centered = align === 'center';
  return (
    <div
      className={
        centered
          ? 'mx-auto mb-14 max-w-3xl text-center md:mb-20'
          : 'mb-12 max-w-3xl md:mb-16'
      }
    >
      {occhiello && (
        <p
          data-reveal="up"
          className={`mb-5 inline-flex items-center gap-4 font-text text-sm font-medium text-accent-600 ${
            centered ? 'justify-center' : ''
          }`}
        >
          <span>{occhiello}</span>
        </p>
      )}
      <h2
        data-reveal="up"
        data-delay="60"
        className="font-display text-[clamp(2.6rem,5.6vw,4.9rem)] leading-[1] tracking-[-0.03em] text-deep [&_em]:not-italic [&_em]:text-accent-600"
      >
        {title}
      </h2>
      {sottotitolo && (
        <p data-reveal="up" data-delay="120" className="mt-6 text-[1.05rem] leading-relaxed text-ink-muted">
          {sottotitolo}
        </p>
      )}
    </div>
  );
}

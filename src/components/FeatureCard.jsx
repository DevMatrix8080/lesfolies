/* Riga editoriale numerata: il numero e il titolo scorrono al hover, la linea si disegna. */
export default function FeatureCard({ num, icon, title, children, delay = 0 }) {
  return (
    <article
      data-reveal="up"
      data-delay={delay}
      className="group relative grid grid-cols-[3.2rem_1fr] gap-x-4 gap-y-2 border-b border-ink/15 py-8 transition-[padding] duration-700 ease-[var(--ease-expo)] hover:pl-3 sm:grid-cols-[4.5rem_1fr_auto] sm:gap-x-8 md:py-10"
    >
      <span
        aria-hidden="true"
        className="row-span-2 font-display text-[1.6rem] italic leading-none text-accent-500 transition-colors duration-500 group-hover:text-accent-600 sm:text-[2rem]"
      >
        {num}
      </span>
      <h3 className="font-display text-[clamp(1.7rem,3vw,2.35rem)] leading-tight tracking-[-0.02em] text-deep">
        {title}
      </h3>
      <span
        aria-hidden="true"
        className="hidden size-11 place-items-center rounded-full border border-ink/20 text-deep transition-all duration-500 ease-[var(--ease-expo)] group-hover:border-accent-600 group-hover:bg-accent-600 group-hover:text-paper sm:row-span-2 sm:grid [&_svg]:size-5"
      >
        {icon}
      </span>
      <p className="col-start-2 max-w-xl text-[1rem] leading-relaxed text-ink-muted">{children}</p>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-accent-600 transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-x-100"
      />
    </article>
  );
}

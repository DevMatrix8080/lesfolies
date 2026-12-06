import { Link } from 'react-router-dom';

/* Pulsante rettangolare: al hover un riempimento sale dal basso, la freccia scorre. */
const base =
  "group/btn relative isolate inline-flex rounded-full min-h-13 cursor-pointer items-center justify-center gap-3 overflow-hidden " +
  "border px-7 py-3.5 font-text text-[0.78rem] font-semibold uppercase tracking-[0.16em] " +
  "bg-no-repeat bg-bottom [background-size:100%_0%] hover:[background-size:100%_100%] " +
  "transition-[background-size,color,border-color,transform] duration-500 ease-[var(--ease-expo)] " +
  "active:scale-[0.97] motion-reduce:transition-none";

const variants = {
  primary:
    "border-accent-600 bg-accent-600 text-paper [background-image:linear-gradient(var(--color-deep),var(--color-deep))] hover:border-deep",
  ghost:
    "border-paper/40 text-paper [background-image:linear-gradient(var(--color-paper),var(--color-paper))] hover:border-paper hover:text-deep",
  outline:
    "border-ink/30 text-ink [background-image:linear-gradient(var(--color-deep),var(--color-deep))] hover:border-deep hover:text-paper",
  champagne:
    "border-gold-light bg-gold-light text-deep-dark [background-image:linear-gradient(var(--color-paper),var(--color-paper))] hover:border-paper",
};

const Arrow = () => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    className="size-4 fill-none stroke-current stroke-[1.6] transition-transform duration-500 ease-[var(--ease-expo)] group-hover/btn:translate-x-1"
  >
    <path d="M4 12h16M14 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Button({
  variant = 'primary',
  className = '',
  external = false,
  to,
  children,
  ...props
}) {
  const extra = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  const cls = `${base} ${variants[variant] ?? variants.primary} ${className}`;

  if (to) {
    return (
      <Link to={to} className={cls} {...props}>
        <span>{children}</span>
        <Arrow />
      </Link>
    );
  }
  return (
    <a className={cls} {...extra} {...props}>
      <span>{children}</span>
      <Arrow />
    </a>
  );
}

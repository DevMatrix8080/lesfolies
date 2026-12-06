import { useState } from 'react';

function resolveSrc(src) {
  if (!src) return src;
  if (src.startsWith('http') || src.startsWith('data:') || src.startsWith(import.meta.env.BASE_URL)) {
    return src;
  }
  const clean = src.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${clean}`;
}

/* Segnaposto rosa quando non c'è una foto pertinente (o non si carica). */
function Placeholder({ alt, className }) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={`${className} grid place-items-center bg-gradient-to-br from-accent-100 to-accent-200`}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-10 text-accent-400" fill="none" stroke="currentColor" strokeWidth="1.2">
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <circle cx="9" cy="10" r="1.6" />
        <path d="m4 18 5-5 4 4 3-3 4 4" />
      </svg>
    </div>
  );
}

export default function FallbackImg({ src, fallback, className = '', alt, ...props }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return <Placeholder alt={alt} className={className} />;
  const resolved = resolveSrc(src);
  return (
    <img
      loading="lazy"
      decoding="async"
      src={resolved}
      alt={alt}
      className={className}
      {...props}
      onError={(e) => {
        if (fallback && e.currentTarget.src !== fallback) e.currentTarget.src = fallback;
        else setFailed(true);
      }}
    />
  );
}

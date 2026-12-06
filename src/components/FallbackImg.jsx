function resolveSrc(src) {
  if (!src) return src;
  if (src.startsWith('http') || src.startsWith('data:') || src.startsWith(import.meta.env.BASE_URL)) {
    return src;
  }
  const clean = src.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${clean}`;
}

export default function FallbackImg({ src, fallback, className = '', ...props }) {
  const resolved = resolveSrc(src);
  return (
    <img
      loading="lazy"
      decoding="async"
      src={resolved}
      className={className}
      {...props}
      onError={
        fallback
          ? (e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = fallback;
            }
          : undefined
      }
    />
  );
}

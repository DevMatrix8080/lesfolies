import { useEffect, useState } from 'react';
import { contatti } from '../data/site';

export default function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={contatti.whatsappMsg}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Scrivici su WhatsApp"
      className={`group fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 flex size-13 items-center justify-center rounded-full bg-deep text-gold-light shadow-[0_18px_32px_-12px_rgba(51,26,37,0.6)] transition-all duration-700 ease-[var(--ease-expo)] hover:bg-accent-600 hover:text-paper active:scale-95 md:right-7 md:bottom-7 md:size-14 print:hidden ${
        visible ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1.5 rounded-full border border-gold/50 animate-pulse-ring"
      />
      <svg viewBox="0 0 24 24" className="size-5 fill-current md:size-6">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5s.8 1.9.8 2c.1.1.1.3 0 .5-.3.6-.6.8-.4 1.1.7 1.2 1.6 2 2.8 2.6.3.2.5.1.7-.1l.8-1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.6.4 0 .1 0 .7-.4 1.4z" />
      </svg>
    </a>
  );
}

# Les Folies — mappa del progetto

Sito vetrina in italiano di un centro estetico a Lido di Jesolo. React 19 + Vite + Tailwind 4 (tema in `src/index.css`), react-router, deploy Vercel. Non leggere tutto: usa questa mappa e apri solo il file che serve.

## Comandi
- `npm run dev` / `npm run build` (verifica sintassi: build deve passare)

## Rotte (`src/App.jsx`, tutte dentro `components/Layout.jsx`)
| Rotta | File |
|---|---|
| `/` | `pages/Home.jsx` (hero, categorie, filosofia, atelier, trattamenti, chi siamo, PNEI, recensioni) |
| `/chi-siamo` | `pages/ChiSiamo.jsx` |
| `/servizi` | `pages/Servizi.jsx` (barra categorie `CatNav` in alto, poi sezioni da `data/servizi.js`) |
| `/contatti` | `pages/Contatti.jsx` |

## Componenti (`src/components/`)
- `Navbar` — header fisso + menu mobile a schermo intero (focus trap, Esc)
- `Footer`, `Layout`, `ScrollManager`, `PageMeta` (title/description), `WhatsAppFloat`
- `Button` (varianti primary/outline/ghost/champagne, `to` = Link, altrimenti `<a>`)
- `SectionHead` (occhiello + titolo + sottotitolo), `FeaturesSection` + `FeatureCard` (righe numerate), `ServiceCard`, `ReviewsSlider`, `Stars`, `AboutPhoto`, `PageHero`, `FallbackImg` (immagine con segnaposto se manca)

## Dati (`src/data/`)
- `site.js` — contatti, `menu`, `orari` (una sola fonte per telefono/mail/orari)
- `servizi.js` — `categorieNav` e `categorie` (voci, prezzi, immagini) della pagina Servizi

## Altro
- `src/hooks/useSiteAnimations.js` — reveal allo scroll (`data-reveal`, `data-delay`, `data-parallax`) e Lenis
- `api/` — endpoint Vercel `/api/reviews` (recensioni Google live; Home ha fallback statico)
- `images/`, `public/` — foto locali; `dist/`, `shots/`, `*-codice.txt` sono artefatti, ignorali

## Convenzioni di stile
- Palette in `@theme` di `index.css`: `paper`, `deep`, `ink`, `accent-50…800`, font `font-display` (Fraunces) e `font-text` (Inter)
- Etichette in sentence case, peso 400–500, niente uppercase/tracking largo, niente gradienti o glow
- Spaziature su griglia 4px; transizioni solo su proprietà nominate (mai `transition-all`)
- Titoli senza punto finale; nessun testo inventato (claim e numeri vanno confermati dal cliente)

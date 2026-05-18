# Hero Section — Video Background

## Obiettivo
Sostituire l'immagine di sfondo statica (`/hero-bg.png`) nella sezione Hero della homepage con il video `Video1.mov`.

## Descrizione
- Il tag `<img>` usato come background in `HeroSection.tsx` viene rimpiazzato da un `<video>` con le stesse classi CSS di posizionamento.
- Il video viene copiato da `reference/Modifiche/Video1.mov` nella cartella `public/` come `hero-bg.mov`.
- Attributi video: `autoPlay`, `muted`, `loop`, `playsInline` (standard per background video su tutti i browser incluso iOS), `aria-hidden="true"`.

## File coinvolti
- `public/hero-bg.mov` — nuovo file video (copiato da reference, 43 MB)
- `src/components/sections/HeroSection.tsx` — sostituzione `<img>` → `<video>`

## Considerazioni tecniche
- `.mov` è supportato da tutti i browser moderni (Safari, Chrome, Firefox, Edge).
- Il componente è già un Server Component (no `"use client"`), il video autoplay non richiede JS.
- Nessuna modifica estetica al layout: stesse classi Tailwind, stesso z-index, stesso comportamento visivo.
- Peso del file: 43 MB — accettabile per un asset video in `public/` (verrà servito staticamente).

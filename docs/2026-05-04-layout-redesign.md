# Redesign Layout Principale — Layout 1.pdf

## Struttura nuova home page (top → bottom)
1. Navbar — YOU SMILE/WE DESIGN + logo + nav + STORE button
2. HeroSection — fullscreen scuro, headline grande, scroll indicator
3. ChiSiamoCarousel — card scura con frecce, carousel (1 slide ora, altri da aggiungere)
4. StatisticheSection — sfondo chiaro (non più primario scuro)
5. ServiziSection (preview) — header con bottone + 3 card servizi
6. ProcessoSection — "WORKFLOW" in colore primario
7. ContattiSection — solo form centrato (no colonna info a sinistra)

## Nuove pagine
- `/login` — pagina login per il portale STORE

## File coinvolti
- `Navbar.tsx` — redesign completo
- `HeroSection.tsx` — fullscreen dark gradient
- `ChiSiamoCarousel.tsx` — nuovo componente carousel
- `StatisticheSection.tsx` — sfondo chiaro
- `ServiziSection.tsx` — nuova home preview
- `ProcessoSection.tsx` — WORKFLOW colorato
- `ContattiSection.tsx` — prop `slim` per home
- `page.tsx` — nuova composizione
- `app/login/page.tsx` — nuova pagina login

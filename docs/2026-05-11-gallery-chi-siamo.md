# Gallery Chi Siamo — Foto reali

**Data:** 2026-05-11  
**Obiettivo:** Sostituire i 6 placeholder "Foto 1…6" nella sezione gallery della pagina Chi Siamo con le foto reali presenti in `reference/Modifiche /Foto Gallery/`.

## Foto disponibili

| File sorgente | File destinazione |
|---|---|
| MAR01638.jpg | gallery-1.jpg |
| MAR02382.jpg | gallery-2.jpg |
| MAR07267.jpg | gallery-3.jpg |
| MAR08167-Modifica.jpg | gallery-4.jpg |
| MAR09910-Modifica-3.jpg | gallery-5.jpg |
| photo-home.jpg.avif | gallery-6.avif |

## Cosa verrà fatto

1. **Copia immagini** in `public/gallery/` con nomi URL-safe.
2. **Aggiornamento gallery** in `src/app/chi-siamo/page.tsx`:
   - Sostituire i 6 `div` placeholder con veri tag `<img>` che puntano a `/gallery/`.
   - Mantenere il layout a scroll orizzontale già esistente (`overflow-x-auto`, `snap-x`).
   - Ogni foto: `w-72 h-56 sm:w-96 sm:h-72`, `object-cover`, angoli arrotondati `rounded-2xl`.

## File coinvolti
- `public/gallery/` (nuova cartella con 6 immagini)
- `src/app/chi-siamo/page.tsx` — sostituzione sezione gallery

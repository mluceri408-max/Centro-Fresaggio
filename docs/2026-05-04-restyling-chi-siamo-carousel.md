# Restyling ChiSiamoCarousel — Banner Full-Width

**Data:** 2026-05-04

## Obiettivo

Trasformare il `ChiSiamoCarousel` da card arrotondata su sfondo bianco a una sezione banner full-width che usa le immagini fornite come background e overlay.

## Descrizione dettagliata

### Stato attuale
- Sezione con sfondo bianco (`bg-background`)
- Card arrotondata (`rounded-3xl`) con sfondo `bg-primary`
- Frecce di navigazione ai lati della card
- Dots indicatori sotto

### Stato desiderato (da reference screenshot)
1. **Sezione full-width** senza padding laterale contenitore
2. **Background**: `Sfondo banner.png` (immagine blu con notch arrotondato in alto al centro) usata come `background-image` assoluto
3. **Overlay**: `Pellicola trasparente.png` posizionata in assoluto sopra il background, prima del contenuto
4. **Layout contenuto** (invariato):
   - Sinistra: logo GIS (bianco), titolo, paragrafi, bottone CTA
   - Destra: foto `foto-banner1.png`
5. **Frecce**: posizionate ai bordi estremi della sezione (non della card)
6. **Dots**: rimangono sotto, centrati

## File coinvolti

- `src/components/sections/ChiSiamoCarousel.tsx` — unico file da modificare
- `public/Sfondo banner.png` — da usare come background (esiste già)
- `public/Pellicola trasparente.png` — overlay trasparente (esiste già)

## Considerazioni tecniche

- La sezione deve avere `position: relative` e `overflow: hidden`
- Il background image viene posizionato con `absolute inset-0 w-full h-full object-cover`
- La pellicola trasparente idem, sovrapposta al background
- Il contenuto deve avere `relative z-10`
- Le frecce escono dal contenitore max-width, posizionate con `absolute` a sinistra/destra della sezione
- Il `min-h` va calibrato per rispecchiare il reference (circa `min-h-[70vh]` o simile)
- Rimuovere `rounded-3xl` dalla card interna

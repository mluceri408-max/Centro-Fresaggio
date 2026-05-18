# Certificazioni — Secondo Banner Carousel

## Obiettivo
Aggiungere l'immagine delle certificazioni ISO al secondo slide del `ChiSiamoCarousel`.

## Descrizione
- L'immagine `Certificazioni.png` (contenente i loghi ISO 13485:2016 e ISO 9001:2015) viene inserita in cima alla colonna destra del secondo slide (layout `checklist`), sopra i tre valori Innovazione / Qualità / Efficienza, come da screenshot di riferimento.

## File coinvolti
- `public/certificazioni.png` — nuovo asset (copiato da `reference/Modifiche/Certificazioni.png`)
- `src/components/sections/ChiSiamoCarousel.tsx` — aggiunta `<img>` nella colonna destra del layout `checklist`

## Considerazioni tecniche
- Nessuna modifica strutturale o estetica al layout esistente: l'immagine si aggiunge sopra la lista `valori` nella colonna destra.
- Il tipo `SlideChecklist` non necessita modifiche (l'immagine è fissa, non configurabile per slide).
- Nessun impatto sugli altri due slide.

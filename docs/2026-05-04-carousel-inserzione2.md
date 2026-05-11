# Inserzione 2 — Seconda slide del ChiSiamoCarousel

## Obiettivo
Aggiungere una seconda slide al componente `ChiSiamoCarousel` con un layout diverso dalla prima: elenco di punti di forza a sinistra e parole chiave a destra.

## Layout (da reference/Modifiche/Inserzione 2.png)
- **Colonna sinistra**: 6 voci con icone spunta (checkmark) teal
- **Colonna destra**: 3 parole chiave in azzurro (#00d2ff) staccate verticalmente:
  - Innovazione
  - Qualità
  - Efficienza

## File coinvolti
- `src/components/sections/ChiSiamoCarousel.tsx` — aggiunta slide nell'array `slides` + gestione layout variabile per slide

## Dipendenze / considerazioni tecniche
- Il tipo `Slide` va esteso per supportare layout alternativi (lista di punti vs paragrafi)
- Le icone spunta possono usare `lucide-react` (`CheckCircle2`) già disponibile
- Il testo delle 6 voci è da confermare con l'utente (non leggibile nell'immagine di riferimento)

## Stato
In attesa di: testo delle 6 voci della colonna sinistra + conferma utente per procedere

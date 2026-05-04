# Redesign Pagina Login

**Data:** 2026-05-04  
**Obiettivo:** Reimplementare `src/app/login/page.tsx` per essere identica al reference `Login.jpg`.

## Design (da Plan agent)

- Sfondo: `linear-gradient(160deg, oklch(0.40 0.085 220) 0%, oklch(0.28 0.075 220) 100%)`
- Logo `/logo.png` centrato, nessun filtro
- Form `max-w-[340px]`, senza card/bordo/ombra
- Label bianche normali, input pill bianchi (`rounded-full bg-white h-10`)
- Pulsante ACCEDI cyan `#00b4d8`, pill, bold uppercase
- Link "Registrati ora!" e "Clicca qui" bianchi sottolineati
- Nessun header/footer/topbar

## File
- `src/app/login/page.tsx` — sostituzione completa
- Nessuna altra modifica richiesta

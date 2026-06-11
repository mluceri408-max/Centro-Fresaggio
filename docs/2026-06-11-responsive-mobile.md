# Responsive Mobile — Allineamento al Layout Desktop

**Data:** 2026-06-11

## Obiettivo

Correggere le proporzioni e il layout della versione mobile (390px, iPhone) in modo che ogni sezione rispecchi l'aspetto della versione desktop, adattato allo schermo piccolo.

---

## Problemi rilevati (confronto screenshot desktop vs mobile)

### 1. HeroSection
- Gallery: le card sono troppo alte (`h-[175px]`) su mobile, occupano troppo spazio
- Banner-menu (immagine centrale): su mobile occupa troppo spazio verticale, il `w-1/2` diventa stretto e alto
- Loghi ISO: posizionati in `absolute left-6 bottom-36` — su schermi piccoli possono sovrapporsi al testo
- Titolo `text-4xl` su mobile è okay ma il layout ISO + testo non è ottimizzato

### 2. ServiziSection
- Desktop: griglia 3 colonne con card immagine + testo
- Mobile: singola colonna con card altissime, l'immagine occupa troppo spazio verticale
- Fix: ridurre altezza immagine su mobile, usare layout compatto `grid-cols-2` per le card

### 3. StatisticheSection
- Desktop: 3 colonne per riga (6 stat totali = 2 righe)
- Mobile: sembra `grid-cols-1` o `grid-cols-2`, crea una lista troppo lunga
- Fix: `grid-cols-2 sm:grid-cols-3`

### 4. ChiSiamoSection (homepage compact + pagina)
- Usa `lg:grid-cols-2`, su mobile collassa a 1 colonna — layout OK
- Padding e spaziature potrebbero essere ridotte su mobile

### 5. ProcessoSection
- Passaggi orizzontali su desktop → verticali su mobile
- Da verificare se la freccia direzionale è gestita correttamente

### 6. CtaBannerSection
- Testo e CTA su mobile sembrano ragionevoli, piccoli aggiustamenti di padding

### 7. Navbar
- Menu hamburger già presente su mobile — sembra funzionante

### 8. Footer
- Layout su mobile sembra okay, piccoli aggiustamenti di spaziatura

---

## File coinvolti

- `src/components/sections/HeroSection.tsx`
- `src/components/sections/ServiziSection.tsx`
- `src/components/sections/StatisticheSection.tsx`
- `src/components/sections/ChiSiamoSection.tsx`
- `src/components/sections/ProcessoSection.tsx`
- `src/components/sections/CtaBannerSection.tsx`
- `src/components/layout/Footer.tsx`

---

## Approccio

Interventi **solo tramite classi Tailwind responsive** (`sm:`, `md:`, `lg:`), senza modificare il layout desktop. Nessuna logica JS aggiuntiva.

# Brand Identity — Font, Colori, Logo

## Obiettivo
Sostituire i placeholder visivi (font Geist, colori blu generici) con l'identità visiva reale del Laboratorio GIS.

## Cosa viene implementato

### Font — Nominee (famiglia locale)
- **Body / testo**: Nominee Medium (weight 400)
- **Titoli / headings**: Nominee ExtraBold (weight 700)
- File copiati in `src/fonts/` e caricati via `next/font/local`

### Colori
- **Primary**: `#004f76` → `oklch(0.41 0.093 240)` — usato per CTA, link, icone, accenti
- **Secondary/Accent**: derivati dallo stesso hue (240°), chroma ridotto
- Aggiornati in `globals.css` nelle variabili `:root` e `.dark`

### Logo
- Ancora non ricevuto (file `Modifiche` nella cartella reference era vuoto)
- Sarà integrato in `Navbar.tsx` e `Footer.tsx` non appena fornito

## File coinvolti
- `src/app/layout.tsx` — rimozione Geist, aggiunta `next/font/local` Nominee
- `src/app/globals.css` — nuove variabili colore + mapping font
- `src/fonts/Nominee-Medium.ttf`
- `src/fonts/Nominee-ExtraBold.ttf`
- `src/components/layout/Navbar.tsx` — logo (da fare)
- `src/components/layout/Footer.tsx` — logo (da fare)

# Allineamento Home Page — Layout 1.pdf

**Data:** 2026-05-04  
**Obiettivo:** Rendere la home page identica al reference design `reference/Modifiche/Layout 1.pdf`.

---

## Cosa verrà modificato

### 1. `ProcessoSection.tsx`
- Rimuovere la label "Come lavoriamo"
- Cambiare il titolo da "Il nostro workflow digitale" a:
  **"UN WORKFLOW DIGITALE, TRASPARENTE E AFFIDABILE"**  
  con la parola **WORKFLOW** evidenziata nel colore primary (blu)
- La descrizione e i 4 step rimangono invariati

### 2. `ServiziSection.tsx`
- Cambiare lo sfondo della sezione in preview da `bg-background` a `bg-muted/30` (grigio chiaro come nel PDF)
- Rimuovere la label "I nostri servizi" dall'header preview (il PDF mostra solo il titolo grande e il pulsante)
- Correggere il titolo preview: "TECNOLOGIA DIGITALE PER OGNI ESIGENZA CLINICA"
- Testo descrittivo: allineato al PDF ("Dal caso più complesso alla riabilitazione complessa...")

### 3. `ContattiSection.tsx`
- Label dei campi uppercase come nel PDF: **NOME E COGNOME**, **STUDIO / LABORATORIO**, **TELEFONO**, **EMAIL**, **MESSAGGIO**
- Pulsante submit: rimuovere icona Send, testo **"INVIA RICHIESTA"** tutto maiuscolo
- Card title: **"INVIA UNA RICHIESTA"** (già corretto)
- Card description: "Compila il form per ricevere informazioni sui nostri servizi."

---

## File coinvolti
- `src/components/sections/ProcessoSection.tsx`
- `src/components/sections/ServiziSection.tsx`
- `src/components/sections/ContattiSection.tsx`

## File NON modificati (già corretti)
- `Navbar.tsx` — struttura già corretta
- `HeroSection.tsx` — già corretto
- `ChiSiamoCarousel.tsx` — già corretto
- `StatisticheSection.tsx` — già corretto
- `src/app/page.tsx` — ordine sezioni già corretto

## Note tecniche
- Nessuna dipendenza esterna da aggiungere
- Nessuna modifica al tema CSS

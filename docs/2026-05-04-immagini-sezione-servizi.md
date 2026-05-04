# Immagini Sezione Servizi

**Data:** 2026-05-04  
**Obiettivo:** Aggiungere un'immagine rappresentativa a ogni card nella sezione "I nostri servizi", usando le immagini presenti in `reference/Immagini servizi/`. Tutte le immagini devono apparire della stessa dimensione e formato.

---

## Cosa verrà fatto

### 1. Copia immagini in `public/servizi/`
Le immagini vengono rinominate con nomi URL-safe (lowercase, trattini) e copiate in `public/servizi/` per essere servite da Next.js.

| File sorgente | File destinazione |
|---|---|
| Corone e ponti personalizzati.png | corone-ponti.png |
| Protesi inplantari.png | protesi-implantari.png |
| Stampa in Laser Melting.png | stampa-laser-melting.png |
| Soluzioni Digitali CAD:CAM.png | soluzioni-cad-cam.png |
| Progettazione CAD.png | progettazione-cad.png |
| Disilicato di Litio.png | disilicato-litio.png |
| PMMA monostrato e multistrato.png | pmma.png |
| Moncone in titanio premilled.png | moncone-titanio.png |
| Allineatori.png | allineatori.png |
| Scheletrato in Laser Melting.png | scheletrato-laser.png |
| Ceramizzazione.png | ceramizzazione.png |
| Dentiere complete e parziali.png | dentiere.png |
| Stampa 3D.png | stampa-3d.png |
| Formazione ed Educazione.png | formazione.png |

### 2. Modifica `ServiziSection.tsx`
- Aggiunta del campo `immagine` a ogni oggetto nel array `servizi`
- Ogni card mostra un'immagine in cima con altezza fissa (`h-48`) e `object-cover` per uniformità
- L'immagine ha un effetto zoom sottile al hover (`group-hover:scale-105`)
- Il `padding` del contenuto viene spostato nella parte inferiore della card
- Il `border-radius` e `overflow-hidden` sulla card radunano tutto

## File coinvolti
- `public/servizi/` (nuova cartella con 14 immagini)
- `src/components/sections/ServiziSection.tsx`

## Dipendenze
- Nessuna nuova dipendenza (si usa `<img>` nativa con Tailwind)

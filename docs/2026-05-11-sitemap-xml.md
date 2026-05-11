# Sitemap XML — 2026-05-11

## Obiettivo

Aggiungere la generazione automatica di `sitemap.xml` al sito Next.js, in modo che ogni nuova pagina venga inclusa automaticamente senza intervento manuale.

## Approccio scelto: `src/app/sitemap.ts` (Next.js App Router nativo)

La soluzione corretta per Next.js App Router è usare la **file convention** `sitemap.ts` direttamente in `src/app/`. Next.js la riconosce automaticamente e serve il file all'URL `/sitemap.xml`.

Il file userà `fs` (Node.js, lato server) per **scansionare ricorsivamente** la cartella `src/app/` alla ricerca di file `page.tsx`, costruendo le route dinamicamente. In questo modo la sitemap si aggiorna da sola ad ogni build quando vengono aggiunte nuove pagine.

## File coinvolti

| File | Operazione |
|------|------------|
| `src/app/sitemap.ts` | Nuovo — genera `MetadataRoute.Sitemap` con scan automatico |
| `src/app/robots.ts` | Nuovo — companion standard, punta alla sitemap |

## Logica di sitemap.ts

1. Legge ricorsivamente tutte le cartelle in `src/app/`
2. Per ogni cartella che contiene un `page.tsx`, ricava il path della route
3. Esclude route private/non indicizzabili (es. `/login`, `/_*`, `/(gruppi)`)
4. Restituisce l'array `MetadataRoute.Sitemap` con `url`, `lastModified`, `changeFrequency`, `priority`

## Priorità delle pagine

| Route | Priority | Change Frequency |
|-------|----------|-----------------|
| `/` | 1.0 | monthly |
| `/servizi` | 0.9 | monthly |
| `/chi-siamo` | 0.8 | monthly |
| `/contatti` | 0.7 | monthly |

## Route escluse

- `/login` — area privata, non indicizzabile

## URL base

Viene letto dalla variabile d'ambiente `NEXT_PUBLIC_SITE_URL`. Se assente, fallback a `https://labgis.it`.

## Dipendenze

- Nessuna dipendenza esterna aggiuntiva
- `fs` e `path` sono moduli Node.js built-in, disponibili lato server in Next.js

## Output

- `GET /sitemap.xml` — risponde con XML valido, generato a build-time (SSG)
- `GET /robots.txt` — risponde con robots.txt che referenzia la sitemap

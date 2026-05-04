# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Environment

Node.js is managed via **nvm**. All commands must be prefixed with:
```bash
export NVM_DIR="$HOME/.nvm" && \. "$NVM_DIR/nvm.sh" &&
```

## Commands

```bash
npm run dev       # dev server at localhost:3000
npm run build     # production build
npm run lint      # ESLint
npx tsc --noEmit  # TypeScript check (no test suite configured)
```

## Stack

- **Next.js 16.2.4** — App Router, all pages are statically generated (SSG)
- **Tailwind CSS v4** — configured via `@theme` directive in `globals.css`; no `tailwind.config.js` exists
- **shadcn/ui 4.x** (`style: "base-nova"`) — uses `@base-ui/react` instead of Radix UI

## Critical: shadcn/ui 4.x button API

`Button` does **not** support `asChild`. For navigation, use `buttonVariants` directly on `<Link>` or `<a>`:

```tsx
import { buttonVariants } from "@/components/ui/button";

// Correct
<Link href="/contatti" className={buttonVariants({ size: "lg" })}>...</Link>

// Wrong — asChild does not exist in this version
<Button asChild><Link>...</Link></Button>
```

## Architecture

```
src/
  app/                    # Next.js App Router pages
    globals.css           # Tailwind theme + OKLCH color variables (blue palette)
    layout.tsx            # Root layout with Italian metadata
    page.tsx              # Home: composes all section components
    chi-siamo/page.tsx
    servizi/page.tsx
    contatti/page.tsx
  components/
    layout/
      Navbar.tsx          # "use client" — sticky nav with mobile menu
      Footer.tsx
    sections/             # Page section components
      HeroSection.tsx
      ServiziSection.tsx  # accepts `preview` prop (shows 3/6 services on home)
      ChiSiamoSection.tsx # accepts `compact` prop (hides CTA button)
      ProcessoSection.tsx
      CtaBannerSection.tsx
      ContattiSection.tsx # "use client" — form with controlled state
    ui/                   # shadcn-generated components (do not edit manually)
  lib/utils.ts            # cn() helper (clsx + tailwind-merge)
```

## Theming

Colors are defined as OKLCH CSS variables in `src/app/globals.css` under `:root`. The primary color is a deep blue (`oklch(0.35 0.12 248)`). To change the brand color, update `--primary` and `--accent` in `:root` and `.dark`.

## Adding shadcn components

```bash
export NVM_DIR="$HOME/.nvm" && \. "$NVM_DIR/nvm.sh" && echo "y" | npx shadcn@latest add <component>
```

If the command fails with a postcss module error, delete `node_modules/postcss` and run `npm install` before retrying.

## Workflow: nuove funzionalità

Prima di sviluppare qualsiasi nuova funzionalità o implementazione:

1. **Recupera la data corrente** eseguendo `date +%Y-%m-%d` via Bash.
2. **Crea un documento di progetto** in `/docs/` con nome `YYYY-MM-DD-nome-funzione.md` (usa la data ottenuta al punto 1).
3. **Il documento deve contenere:**
   - Obiettivo della funzionalità
   - Descrizione dettagliata di cosa verrà implementato
   - File coinvolti / struttura prevista
   - Eventuali dipendenze o considerazioni tecniche
4. **Attendi la conferma esplicita dell'utente** prima di scrivere qualsiasi codice.

Non iniziare mai lo sviluppo senza aver prima creato il documento e ricevuto l'ok.

## Placeholder content

The following are placeholder values to replace with real data:
- Phone: `+39 000 000 0000` (in `Navbar.tsx`, `ContattiSection.tsx`, `Footer.tsx`, `CtaBannerSection.tsx`)
- Email: `info@labgis.it` (in `Footer.tsx`, `ContattiSection.tsx`)
- Address: `Via Roma 1, 00100 Roma (RM)` (in `Footer.tsx`, `ContattiSection.tsx`)
- Company name: `Laboratorio Odontotecnico GIS`
- Contact form: currently logs to state only — needs a backend/email service (e.g. Resend)

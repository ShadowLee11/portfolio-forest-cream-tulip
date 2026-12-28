**Live demo:** https://portfolio-forest-cream-tulip.vercel.app

# Portfolio — Forest / Cream / Tulip · A D M Tanim Tasnam

Field Notes editorial portfolio for **A D M Tanim Tasnam** ([@ShadowLee11](https://github.com/ShadowLee11)), Seoul-based full-stack & AI developer — **Grade A — Forest, Cream & Tulip** edition.

**Palette:** Forest `#1e3a2f` · Cream `#f3ead9` · Tulip `#b23a2e` · Sage arch `#8fae94`

Same upgraded design in every color-grade edition; this repo defaults to the Forest / Cream / Tulip grade. Other grades remain available via the grade-token CSS in `app/globals.css` (`[data-grade]` variants).

## Screenshots

| Desktop — 1440×900 | Mobile — 390×844 |
| --- | --- |
| ![Desktop](docs/screenshots/desktop.png) | ![Mobile](docs/screenshots/mobile.png) |

## Highlights

- **Editorial cutout hero**: grade-token grading, ghost TANIM outline type, Inter headline with serif-italic accents, JetBrains Mono labels, transparent cutout portrait (`public/tanim-cutout.png`) over a sage arch.
- **Dark plates**, grid lines, plus markers, and scroll-triggered reveals throughout.
- **Flagship section** with animated counters (Redis from scratch, RAG Doc Chatbot, Korean Job Analyzer).
- **All 18 public projects** with live filter + search, animated counters, and scroll-triggered reveals.
- Responsive mobile layout, semantic HTML, aria labels, keyboard-focusable filters/search.

## Stack

Next.js 15 · React 19 · TypeScript · Tailwind CSS

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
npm test           # data integrity tests
npm run build      # production build
```

## Projects showcased

18 repositories under [github.com/ShadowLee11](https://github.com/ShadowLee11), including
[redis-from-scratch](https://github.com/ShadowLee11/redis-from-scratch),
[rag-doc-chatbot](https://github.com/ShadowLee11/rag-doc-chatbot) and
[korean-job-analyzer-extension](https://github.com/ShadowLee11/korean-job-analyzer-extension).

## Color-grade editions

- [portfolio-forest-cream-tulip](https://github.com/ShadowLee11/portfolio-forest-cream-tulip) — Grade A
- [portfolio-burnt-orange](https://github.com/ShadowLee11/portfolio-burnt-orange) — Grade B
- [portfolio-cream-light](https://github.com/ShadowLee11/portfolio-cream-light) — Grade C2

Design inspiration: contemporary Framer/Dribbble portfolio layouts (visual reference only, no assets copied).

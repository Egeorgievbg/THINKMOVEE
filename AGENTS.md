# AGENTS.md — Think Move Academy (`Egeorgievbg/THINKMOVEE`)

## Stack & Conventions
- **Framework:** Next.js 15 App Router + TypeScript (strict) + `lucide-react`
- **Fonts:** `Manrope` (`--font-manrope`) + `Noto Serif` (`--font-serif`) via `next/font/google`
- **Design System:** `src/app/globals.css` (`--ink`, `--navy`, `--canvas`, `--white`, `--mint`, `--amber`, `--coral`)
- **Central Data:** `src/lib/site-data.ts` (programs, trainers, blog articles, schedule, FAQs)
- **Images:** Local WebP assets in `public/images/` (always provide `sizes` and descriptive Bulgarian `alt`)
- **SEO:** JSON-LD via `src/components/JsonLd.tsx`, dynamic `src/app/sitemap.ts` and `src/app/robots.ts`
- **Forms:** `src/components/BookingForm.tsx` submits to `POST /api/assessment`

## Verification Checklist
Before committing or opening a PR:
1. `npm run typecheck`
2. `npm run build`
3. Verify all routes render with valid Bulgarian copy, accessible labels, and zero broken links.

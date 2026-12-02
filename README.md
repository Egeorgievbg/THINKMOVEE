# Think Move Academy (`Egeorgievbg/THINKMOVEE`)

Модерна шахматна академия в Плевен и онлайн — Next.js 15 App Router (TypeScript).

## Бърз старт
```bash
npm install
npm run dev
```

## Скриптове
- `npm run dev` — локален dev сървър
- `npm run build` — production build
- `npm run typecheck` — TypeScript проверка
- `node scripts/smoke-test.mjs` — автоматизиран smoke test на всички маршрути и `/api/assessment` (след `npm run build`)

## Environment променливи (Vercel / `.env.local`)
Виж [.env.example](./.env.example):
- `NEXT_PUBLIC_SITE_URL` — production домейн (по подразбиране `https://www.thinkmove.bg`)
- `RESEND_API_KEY`, `LEAD_FROM_EMAIL`, `LEAD_TO_EMAIL` — имейл известяване при ново запитване
- `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` — мигновено известяване в Telegram
- `LEAD_WEBHOOK_URL` — webhook за Make / Zapier / CRM

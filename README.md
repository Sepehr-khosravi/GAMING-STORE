# GPT Game Shop — Demo Edition

A Next.js game-store portfolio project configured to run without PostgreSQL, Prisma, Redis, or Docker services.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Demo data and accounts

The app starts with sample categories, products, variants, customers, orders, payments, banners, a sample cart, and favorites. The sample data lives in `app/lib/demo-store.ts` and is held in memory by the Next.js server process. It is shared by API requests and survives browser refreshes while the server is running. Restarting the server resets the data to its original sample state.

Authentication uses a demo OTP provider. The verification code is always **123456**. Sample accounts:

- Admin: `09120000000`
- Customer: `09121111111`

Both accounts are already verified. For a fresh registration, use any valid-looking Iranian mobile number and the same demo OTP.

## Demo limitations

- This is a portfolio/demo environment, not production authentication or payment infrastructure.
- All changes are temporary and reset when the server restarts.
- Payment flows are simulated; no real payment is taken.
- The in-memory demo store implements only the data operations used by this app; it is intentionally not a general-purpose database or ORM.

## Build

```bash
npm run build
npm start
```

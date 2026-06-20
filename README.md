# 1Now — Booking Risk MVP

An AI-powered booking risk screener for vehicle rental operators.

Customers submit a rental request through a 3-step booking form.
The request lands in the operator dashboard, where Claude automatically
evaluates fraud/damage risk and recommends Approve / Review / Decline —
with full reasoning the operator can inspect before deciding.

## Quick start

```bash
npm install
cp .env.example .env.local
```

Open `.env.local` and set your keys:

```
VITE_ANTHROPIC_API_KEY=sk-ant-...
VITE_OPERATOR_PASSWORD=your-secure-password
```

Then run:

```bash
npm run dev
```

## Two-browser demo

Customer and operator are separate routes so you can run them side by side:

| Role | URL |
|------|-----|
| Customer sign in / register | `http://localhost:5173/signin` |
| Customer booking | `http://localhost:5173/book` |
| Customer profile | `http://localhost:5173/profile` |
| Operator dashboard | `http://localhost:5173/operator` |

1. Open **Browser 1** at `/signin` — register or sign in, then book a vehicle.
2. Open **Browser 2** at `/operator` — sign in with your operator password.
3. The new booking appears in the operator queue within a few seconds (via `localStorage` sync). AI risk checks run once and are saved — they are not re-run when you refresh or revisit the operator page.

## Demo flow

1. **Customer sign in** (`/signin`) — register once with name, email, phone, and driver's license. Your profile is saved for future bookings.
2. **Customer booking** (`/book`) — pick a vehicle and dates. Step 3 shows your saved profile (no re-entry) — just add optional notes and submit.
3. **Operator page** (`/operator`) — password-protected. New submissions show a toast and trigger a one-time AI risk check. The customer success screen updates when you approve or decline.

### Cross-tab sync

Open the customer page in one browser window and the operator page in another (same machine, same origin). Submit a booking on the customer side and watch it appear on the operator side — no refresh needed. This is powered by `localStorage` + polling (see `src/utils/storage.js`).

## Project structure

```
src/
  constants/      fleet data, seed bookings, theme colors
  utils/          date math, avatar generation, AI prompt + fetch, storage
  hooks/          useWindowWidth, useRiskCheck (handles AI call lifecycle)
  components/
    ui/           shared primitives — Avatar, Pill, RiskBar, FactorRow, Input
    customer/     sign in, profile, 3-step booking wizard, success screen
    admin/        operator login, sidebar, detail view, batch view, toast, top bar
  App.jsx         routes: /signin, /book, /profile (customer) and /operator (admin)
```

## Notes

- Risk scoring is powered by the Anthropic Messages API (`claude-sonnet-4-6`),
  called directly from the browser using `anthropic-dangerous-direct-browser-access`.
  This is fine for a local demo; in production you'd proxy this through a
  backend so the API key never ships to the client.
- AI assessment results are persisted in `localStorage` so each booking is only
  scored once (unless you manually click re-run in the detail view).
- Bookings persist to `localStorage` — there's no real backend. Refreshing
  keeps your data; clearing browser storage resets to the seed data.
- Seed bookings (Marcus, Jamie, Sofia, Derek) are pre-loaded so the admin
  dashboard isn't empty on first run.

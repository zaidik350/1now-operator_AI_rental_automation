# 1Now — Booking Risk MVP

An AI-powered booking risk screener for vehicle rental operators.

Customers submit a rental request through a 3-step booking form.
The request lands in the operator dashboard, where Claude automatically
evaluates fraud/damage risk and recommends Approve / Review / Decline —
with full reasoning the operator can inspect before deciding.

## What the app does

This is a local MVP with no backend. It simulates a premium rental workflow
from customer signup through operator review:

1. Customers register or sign in with email and password.
2. They save a profile with name, phone, and driver's license details.
3. They choose a vehicle, select dates, add notes, and submit a booking.
4. The booking is saved to browser storage and appears in the operator portal.
5. The operator sees an AI-assisted risk summary, score, and recommendation.
6. The operator manually approves or declines the request.
7. The customer success screen updates based on the operator decision.

## How it works

### Routes

- `/signin` for customer registration and login
- `/book` for the customer booking wizard
- `/profile` for editing saved customer details
- `/operator` for the password-protected operator dashboard

### Customer flow

The customer side is backed by `sessionStorage` for the active login and
`localStorage` for saved profiles and booking data. A customer registers once,
then reuses the stored profile on future bookings.

The booking wizard has three steps:

1. Choose a vehicle.
2. Choose pickup and return dates plus pickup city.
3. Confirm the saved profile, add optional notes, and submit.

When the booking is submitted, the app builds a booking record with:

- customer name, email, phone, license, and license region
- account age, booking history, and rating proxy
- vehicle name, category, and value
- start date, end date, duration, advance notice, and price
- optional notes and pickup location

### Operator flow

The operator portal is protected by a password from `VITE_OPERATOR_PASSWORD`.
Once signed in, the dashboard loads seed bookings or saved bookings from
browser storage. New bookings are detected through `localStorage` sync and a
short polling loop.

The operator can switch between:

- detail view for one booking
- batch review for all bookings

Each booking can be manually marked as approved or declined, and the decision
is persisted so the customer success screen can reflect it.

### Risk scoring

The app now separates deterministic scoring from AI-generated explanation.

- `src/utils/riskScoring.js` computes the base score, risk level, triggered
  flags, and recommendation using fixed rules.
- `src/utils/ai.js` sends those results to Claude only for a narrative summary
  and factor list.
- The UI still receives the same object shape: risk level, score,
  recommendation, summary, and factors.

This means Claude no longer invents the final score or decision. It explains
the rules-engine result instead.

### Persistence

The app stores data entirely in the browser:

- customer sessions in `sessionStorage`
- bookings in `localStorage`
- AI assessments in `localStorage`
- operator decisions in `localStorage`
- customer profiles in `localStorage`

Refreshing the page keeps the data. Clearing browser storage resets the app
back to the seed bookings.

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

- Claude is used only for explanation now; the final score and recommendation
  come from deterministic rules in `src/utils/riskScoring.js`.
- The Anthropic Messages API (`claude-sonnet-4-6`) is called directly from the
  browser using `anthropic-dangerous-direct-browser-access`. This is fine for a
  local demo; in production you'd proxy this through a backend so the API key
  never ships to the client.
- AI assessment results are persisted in `localStorage` so each booking is only
  scored once, unless the operator manually re-runs the check.
- Seed bookings (Marcus, Jamie, Sofia, Derek) are pre-loaded so the operator
  dashboard is populated on first run.
- There is no real backend, payment processing, or vehicle inventory service.
  The app is a browser-only MVP that demonstrates booking intake and manual risk
  review.

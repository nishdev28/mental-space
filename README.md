# Thought Pudding

A mobile-first redesign landing page for Thought Pudding, built with Next.js App Router, TypeScript, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production checks

```bash
npm run build
npm run lint
```

## Structure

- `app/` — layout and landing page
- `components/` — page sections and interactive controls
- `components/booking/` — front-end booking bottom sheet
- `lib/` — typed mock data and API-shaped booking functions

The booking flow is a mock only. Replace `getSlots` and `bookSlot` in `lib/booking.ts` with real endpoint calls when backend services are available.

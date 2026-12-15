# Zane's Car Detailing

Marketing and booking site for a local interior car detailing business.

- `frontend/` – React + Vite site (React Router, `motion` for animations)
- `backend/` – Express + Prisma + PostgreSQL (API not built yet; only the database schema exists)

## Frontend

```sh
cd frontend
npm install
npm run dev   # http://localhost:5190
```

Pages:

- `/` – hero, services, approved customer reviews, contact form
- `/schedule` – customers pick up to 3 dates (at least 3 days out, max 2 bookings per day) and leave their name and email

Reviews and calendar availability are mock data in `src/data/` until the API exists.

## Backend

```sh
cd backend
npm install
cp .env.example .env   # then set DATABASE_URL
npm run db:migrate
```

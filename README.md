# RestoWorks — Full Stack Restaurant Website

Features:
- React + Vite + Tailwind frontend with React Router: Home, Menu, Menu Detail, Gallery, Reservations, About, Contact
- Express backend with MongoDB (Mongoose). Menu and Gallery stored in DB; contact messages saved to MongoDB and optionally emailed via SMTP
- Docker + docker-compose for local development (includes MongoDB)
- Production build: backend serves frontend `dist/`

## Quick local dev (requires Docker)
1. `docker-compose up --build`
2. Frontend: http://localhost:3000, Backend: http://localhost:5004

## Without Docker (local)
- Start MongoDB locally and set `MONGODB_URI` in `backend/.env`
- Backend:
  ```
  cd backend
  npm install
  cp .env.example .env
  # edit .env
  npm run dev
  ```
- Frontend:
  ```
  cd frontend
  npm install
  # initialize tailwind
  npx tailwindcss -i ./src/styles.css -o ./src/tailwind-output.css --watch
  npm run dev
  ```

## Deploying
- Backend: Render / Heroku / Railway — set `MONGODB_URI` environment variable and (optionally) SMTP vars
- Frontend: Vercel (deploy the frontend folder). Configure proxy or set CLIENT_URL and allow CORS in backend.
- Alternatively, build frontend (`npm run build`) and let the backend serve the `dist/` folder (used in Docker setup).

## GitHub & CI
- Create a GitHub repo and push this project.
- Add GitHub Actions to build + run tests or deploy to Render.

## Notes
- SMTP: set `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO` in backend `.env` to enable email notifications.
- This is a starter project — extend with auth, ordering system, admin panel, payments, etc.

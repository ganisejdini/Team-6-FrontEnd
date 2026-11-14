# PinStory - Frontend

React frontend for **PinStory** (Μηχανική Λογισμικού ΙΙ, 2026-2027, Team 6).
Built with **React + Vite**, React Router, axios and Leaflet (OpenStreetMap) for the map.

## How to run

The backend must be running first (http://localhost:3001).

```bash
npm install
npm run dev
```

Open http://localhost:5173 and sign in with `katie@pinstory.com` / `123456`.

Optional: copy `.env.example` to `.env` to change the backend URL (`VITE_API_URL`).

## Screens

| Screen | Route | Mockup | Backend endpoints |
|--------|-------|--------|-------------------|
| Entry | `/` | M-13 | |
| Sign in | `/login` | M-14 | POST /auth/login |
| Home (search, categories, map, list) | `/home` | M-1, M-4 | GET /experiences |
| Create new experience | `/experiences/new` | M-2, M-3 | GET /categories, POST /experiences |
| Experience details | `/experiences/:id` | M-6, M-8, M-10, M-12 | GET/PUT/DELETE /experiences/:id, POST /experiences/:id/pictures, DELETE /pictures/:id, POST /experiences/:id/comments, PUT/DELETE /comments/:id, POST /reports |
| Add user to experience | `/experiences/:id/add-user` | M-9, M-11 | GET /users/:id/mutual-followers, POST /experiences/:id/users |
| Personal information | `/profile` | M-15, M-16 | GET /users/:id, PUT /users/:id |
| Profile privacy | `/profile/privacy` | M-17 | PUT /users/:id/profileType |

Extra: light / dark mode toggle (R-18) in the header.

## Project structure

```
src/api/         axios client and one file per resource
src/components/  reusable UI components (Header, Avatar, map, cards, stars)
src/pages/       one component per screen
src/context/     AuthContext (logged-in user), ThemeContext (light/dark)
src/hooks/       useApi (data, loading, error)
src/router/      routes and protected routes
src/utils/       constants, formatters, validators, storage
src/styles/      CSS variables (colours from the mockups)
```

# 🗺️ PinStory Frontend

PinStory ("Map your moments") React web application built with **React 18** and **Vite**.

## 📱 Features & Implemented Screens
The frontend implements all UI flows specified in the requirements and mockups:
1. **Entry / Landing Screen (`/`)** — M-13: Brand intro, logo, and entrance to authentication.
2. **Sign In Screen (`/signin`)** — M-14: User sign-in with email & password, calling `POST /api/auth/login`.
3. **Personal Information Screen (`/personal-info`)** — M-15: Profile photo upload representation, name, surname, date of birth, nationality, and gender. Calls `PUT /api/users/:userID`.
4. **Confirmation Screen (`/confirmation`)** — M-16: Success checkmark feedback display after updating profile.
5. **Profile Privacy Screen (`/profile-privacy`)** — M-17: Toggle between **PRIVATE** and **PUBLIC** profile visibility.
6. **Home / Map Screen (`/home`)** — M-1 & M-4:
   - Interactive SVG map with dynamic pins.
   - Category filtering (Coffee, Activities, Sights).
   - Search bar by keyword/experience.
   - List of experiences with ratings, author info, and photo thumbnails.
   - Floating action button to create experiences.
   - Consumes `GET /api/experiences`.
7. **Create New Experience Screen (`/create-experience`)** — M-2 & M-3:
   - Map preview.
   - Location input with pin icon.
   - Date picker with calendar icon.
   - Category selector.
   - Validation notification for empty fields (*"Please fill in all fields for your experience!"*).
   - Consumes `POST /api/experiences`.
8. **Experience Details Screen (`/experience/:id`)** — M-6, M-8, M-10, M-12:
   - Description editor.
   - Picture gallery with "+" upload action.
   - Users/Participants display with "Add user" modal (M-9 & M-11) for searching and adding mutual followers.
   - Interactive 5-star rating system.
   - Comments list with heart like buttons and real-time comment submission.
   - Consumes `GET /api/experiences/:expID`, `POST /api/experiences/:expID/comments`, `POST /api/experiences/:expID/pictures`, `POST /api/experiences/:expID/users`.

## 🛠️ Tech Stack
- **Framework:** React 18 + Vite
- **Routing:** React Router DOM v6
- **HTTP Client:** Axios (configured with base URL from environment variables)
- **Styling:** Custom CSS variables matching the official mobile mockups

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Configure Environment
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Default configuration:
```env
VITE_API_URL=http://localhost:5000
```

### 3. Start Development Server
```bash
npm run dev
```
Open `http://localhost:5173` in your browser.

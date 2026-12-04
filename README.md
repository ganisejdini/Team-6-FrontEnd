# Team-6-FrontEnd

PinStory is a React and Vite experience journal based on the team's PinStory mockups. The Explore map, experience editor, detail view, mutual follower picker, people directory and profile editor use the Express API.

## Run locally

Use Node.js 22.12 or newer and start the [matching backend](https://github.com/ganisejdini/Team-6-BackEnd/tree/dimitris) first.

```sh
npm ci
npm run dev
```

Open http://localhost:5173. The sign-in form is prefilled for Katie's demo account. Maria and Alex also have accounts at `maria@pinstory.example` and `alex@pinstory.example`. All use `PinStoryDemo1!`.

The API defaults to http://localhost:3000/api. For another address, copy `.env.example` to `.env`, set `VITE_API_URL` and restart Vite. Set the backend's `FRONTEND_ORIGIN` to the exact browser origin. The map uses Leaflet and OpenStreetMap tiles and requires internet access for its basemap.

## Frontend E2E tests

Install the test dependency and Chromium:

```sh
npm install --save-dev @playwright/test
npx playwright install chromium
```

Start the matching backend and run the Frontend 2 profile happy-path test:

```sh
npm run test:e2e
```

Set `PLAYWRIGHT_BASE_URL` and `VITE_API_URL` to test a deployed frontend and backend. The test verifies sign-in, profile editing, saving and persistence after a page reload.

Choose **Create an account** to register with a new email and password. New accounts last until the backend restarts. To remove an experience you created, open it and select **Delete experience**, then **Confirm deletion**.

## Try the four main flows

1. From Explore choose **Add experience**. Position the pin, enter a location and date, then save. The new entry appears on the map and in the experience list.
2. Open the entry and upload a JPG or PNG under **Pictures**.
3. Choose **Add user**, search for Maria and add her. Sign in as Maria to contribute a picture.
4. Open **Profile**, edit personal information, optionally select a photo and save.

For a production build run `npm run build`. To preview locally after stopping the development server use `npm run preview -- --port 5173`. Browser routes require your hosting service to serve `index.html` for application paths. The backend resets demo data on restart.

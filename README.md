# OAT Training Dashboard

A personal training dashboard for an OAT athlete, with tabs for today, the week, the month, health, snow, the season and the goal race.

- `index.html` is the whole app. It reads `/api/data`.
- `api/_season.js` holds the athlete's data, encrypted with AES-256-GCM. `api/data.js` decrypts it with the `DATA_KEY` environment variable set on Vercel. Without that key the file is unreadable.
- `middleware.js` puts the site behind a password (`DASH_PASSWORD` on Vercel).
- `data/season.sample.json` shows the data shape. Real data files and the build script stay local.
- `scripts/encrypt.mjs` turns a local `data/season.json` into `api/_season.js`.
- The Snow tab pulls live forecasts from the National Weather Service in the browser.

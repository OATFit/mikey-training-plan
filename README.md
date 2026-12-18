# OAT Season

A one-page season dashboard for an OAT athlete: race countdown, season phases, this week's key sessions, recovery, training load, filming tracker and a cutoff planner for the Brink 100.

- `index.html` is the whole page. It reads `data/season.json`.
- Personal training and health data is **not** in this repo. It lives in the `SEASON_DATA` environment variable on Vercel and is served by `api/data.js`. `data/season.sample.json` shows the shape.
- `middleware.js` puts the site behind a password. Set `DASH_PASSWORD` in the Vercel project.
- The script that builds `season.json` holds personal inputs, so it stays local too.

Code deploys from this repo. Health data never passes through GitHub.

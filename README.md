# OAT Season

A one-page season dashboard for an OAT athlete: race countdown, season phases, this week's key sessions, recovery, training load, filming tracker and a cutoff planner for the Brink 100.

- `index.html` is the whole page. It reads `data/season.json`.
- `data/season.json` holds personal training and health data and is **not** in this repo. `data/season.sample.json` shows the shape.
- `middleware.js` puts the site behind a password. Set `DASH_PASSWORD` in the Vercel project.
- The script that builds `season.json` holds personal inputs, so it stays local too.

Deploys go straight to Vercel with the real data file included, so health data never passes through GitHub.

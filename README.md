# Duo Missions

A two-player live mission map for couples. Drop a pin, name a quest, pick a category and how much ♥ it's worth. Your partner sees it on their phone instantly, can navigate there, and hits **Mission Complete**. Both phones show the celebration and the hearts count up.

## What syncs live between the two phones
- Missions: post, edit, delete, complete, reopen
- Player names. Either of you can rename either player (Crew → tap a name).
- Live location while the app is open (toggle in Crew)
- **GO** draws a pink GPS path from you to the mission (walk or drive). It re-routes as you move, and a Complete button appears when you arrive.
- Online/offline presence, plus a toast and vibration when your partner does something

## How it works
- `public/`: the installable mobile web app (PWA). The map is MapLibre with OpenFreeMap tiles, restyled in `public/map-style.js`. Address search uses Photon (OpenStreetMap). Routes come from the free OSM routers at routing.openstreetmap.de; if they're unreachable, GO falls back to a dashed straight line.
- **Live sync has two interchangeable backends:**
  - **Firebase Realtime Database**, used when `public/firebase-config.js` has a config. This is the hosted version on GitHub Pages, and it's free. The database rules are in `database.rules.json`.
  - **The bundled Node server** (`server.js`), used when the config is `null`. It's handy for local testing and stores crews in `data/<CODE>.json`.
- Pairing: one of you taps **Create crew**, then **Share invite**. The other opens the link (or types the code) and is in. A new phone can re-pair as an existing player with the same code.

## Hosting (free): GitHub Pages + Firebase
Every push to `main` publishes `public/` to GitHub Pages through `.github/workflows/pages.yml`. Open the Pages link on both phones, then install it: iPhone: Share → *Add to Home Screen*; Android: menu → *Install app*.

If you ever change the database rules, paste `database.rules.json` into Firebase console → Realtime Database → Rules → Publish.

## Run it locally
```bash
cd "Duo Missions"
npm start
```
Open http://localhost:8787 (this uses the Node server whenever `firebase-config.js` is `null`). For a second "phone" on the same computer, open http://127.0.0.1:8787 in another tab. It counts as a different device.

## Limits right now
- Location only updates while the app is open (no background tracking).
- No push notifications when the app is closed. That needs Web Push, which is a good next step.

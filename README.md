# Duo Missions

A two-player live mission map for couples. Drop a pin, name a quest, pick a category and how much ♥ it's worth. Your partner sees it on their phone instantly, can navigate there, and hits **Mission Complete**. Both phones show the celebration and the hearts count up.

## What syncs live between the two phones
- Missions: post, edit, delete, complete, reopen
- Player names. Either of you can rename either player (Crew → tap a name).
- Live location while the app is open (toggle in Crew)
- **GO** draws a pink GPS path from you to the mission (walk or drive). It re-routes as you move, and a Complete button appears when you arrive.
- Online/offline presence, plus a toast and vibration when your partner does something

## How it works
- `server.js`: a zero-dependency Node server. It serves the app and pushes changes to both phones over Server-Sent Events. Each couple is a **crew** with a 6-character code, saved to `data/<CODE>.json`.
- `public/`: the installable mobile web app (PWA). The map is MapLibre with OpenFreeMap tiles, restyled in `public/map-style.js`. Address search uses Photon (OpenStreetMap). Routes come from the free OSM routers at routing.openstreetmap.de; if they're unreachable, GO falls back to a dashed straight line.
- Pairing: one of you taps **Create crew**, then **Share invite**. The other opens the link (or types the code) and is in. A new phone can re-pair as an existing player with the same code.

## Run it
```bash
cd "Duo Missions"
npm start
```
Open http://localhost:8787. For a second "phone" on the same computer, open http://127.0.0.1:8787 in another tab. It counts as a different device.

## Getting it on both phones
Phones only allow live location on **https**, so the app needs an https address:

**Quick test (same day, your laptop stays on):** run a free tunnel next to the server:
```bash
brew install cloudflared
```
```bash
cloudflared tunnel --url http://localhost:8787
```
It prints an `https://….trycloudflare.com` link. Open it on both phones.

**Permanent:** deploy this folder to any Node host that gives you https: Render, Railway, Fly.io or a small VPS. The start command is `npm start`, and the host provides `PORT`. Give it a persistent disk and point `DATA_DIR` at it, or missions reset when the server restarts.

**Install as an app:** open the https link → iPhone: Share → *Add to Home Screen*; Android: menu → *Install app*.

## Limits right now
- Location only updates while the app is open (no background tracking).
- No push notifications when the app is closed. That needs Web Push, which is a good next step.

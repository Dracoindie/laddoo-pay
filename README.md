# Laddoo Pay 🟠

**Pay a little, smile a lot.**

Laddoo Pay is a playful payments app for India. Pay friends, split bills and save spare change, with a happy little laddoo who cheers you on and warns you about scams.

This repository is the **frontend only**. There is no backend: the app runs fully in the browser with sample data, and everything you do (payments, savings, groups, settings) is saved in your browser's local storage on that device. No real money moves.

**Live app:** https://dracoindie.github.io/laddoo-pay/

## Features

- **Pay, request and scan**: pay contacts or shops, hold-to-pay so money never goes by accident, payment stickers, coin clink sound
- **Kavach scam shield**: flags risky payees and requests, with a cooling-off lock
- **Gullak**: round-ups drop into a clay pot toward a goal, and you can drag coins in yourself
- **Groups (tolis)**: standing split groups for flatmates, trips and lunch crews, plus auto-grouped online spends (food, grocery, shopping)
- **Bills and recharge**: power, DTH, water, gas, FASTag and mobile plans
- **Laddoo Challenges**, weekly report card, stickers and rewards
- **Family mode**: pocket money, chores, approvals and limits for kids
- **Laddoo Lite / Tap & Go**: small payments without a PIN
- **Hinglish voice pay**, **Shagun envelopes**, **Laddoo Gold**, **AutoPay**, all banks in one place
- Login and sign-up flow (any 10-digit number works; `9876543210` signs in as the sample user Riya)
- Light and dark mode, installable as an app (PWA) and works offline

## Run locally

No build step. Serve the folder with any static server:

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

## Project structure

```
index.html              App shell
assets/css/app.css      Styles (soft, playful theme; light and dark)
assets/js/app.js        App logic, sample data and on-device saving
assets/icons/           App icons
manifest.webmanifest    Install metadata
sw.js                   Offline cache
```

## Deploy

The site is served by GitHub Pages from the `main` branch root. Every push to `main` updates the live app.

## Reset

In the app, go to **Me → Reset app data** to clear what is saved on your device and start again with the sample data.

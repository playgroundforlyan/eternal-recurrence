# Eternal Recurrence

A minimalist app that asks you one question, once a day:

> **Would you relive today?**

It's inspired by Nietzsche's thought experiment of *eternal recurrence* — if you had to live this exact life, this exact day, over and over for eternity, would you want to? Answer **Yes** or **No**. That's the whole app.

## Principles

- **One thing, done well.** One question a day. No journaling, no AI, no analytics beyond a simple count.
- **Private by default.** Your answers are stored only in your browser (`localStorage`). No accounts, no server, no tracking.
- **Editable today, immutable past.** You can change today's answer until midnight; previous days never change.
- **Yours to keep.** Export your data to a JSON file anytime and import it back — the only way to back up or move to another device.

## Install it on your phone

Open the app in your browser, then:

- **iOS (Safari):** Share → *Add to Home Screen*.
- **Android (Chrome):** menu → *Install app* / *Add to Home Screen*.

It runs offline and behaves like a native app once installed.

> **No reminders (yet).** There is no daily notification. Reliable background reminders on the web require a server and don't work at all on iOS web apps, so they're intentionally left out of this first version. Open the app when the day feels done.

## Backup & transfer

- **Export** downloads a `eternal-recurrence-backup-YYYY-MM-DD.json` file.
- **Import** replaces your current data with a previously exported file (after a confirmation). Malformed files are rejected without touching your existing data.

## Develop

Requires [Node.js](https://nodejs.org/) 18+.

```bash
npm install      # install dependencies
npm run dev      # start the dev server
npm run build    # production build into dist/
npm run preview  # serve the production build locally
npm run typecheck # type-check without emitting
```

## Tech

- [Vite](https://vitejs.dev/) + vanilla TypeScript — no UI framework; the app is one screen.
- [vite-plugin-pwa](https://vite-pwa-org.netlify.app/) — service worker, offline caching, and web app manifest.
- Deployed as a static site to **GitHub Pages** via GitHub Actions.

## Deploy (GitHub Pages)

1. Push this repo to GitHub as `eternal-recurrence` (the Vite `base` in `vite.config.ts` assumes that repo name — change it if you rename).
2. In the repo: **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and publishes automatically.
4. The app goes live at `https://<your-username>.github.io/eternal-recurrence/`.

## License

[MIT](./LICENSE)

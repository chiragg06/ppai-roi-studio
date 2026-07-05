# PPAI ROI Studio: Marketing ROI Calculator

A ChatGPT-style single-page app for estimating the ROI of promotional product
campaigns. Pick a campaign template from the sidebar, watch impressions, CPM,
brand recall, and effective ROI update live as you change inputs, then open a
report you can download as a PDF (browser print, then Save as PDF).

Template to report is 2 clicks, with live numbers appearing at click 1.

## Stack

- [Vite](https://vite.dev) + React 18, plain JS/JSX
- [Recharts](https://recharts.org) for the report charts (SVG, prints cleanly)
- [lucide-react](https://lucide.dev) icons, self-hosted Inter via Fontsource
- Plain CSS: design tokens in `src/styles/tokens.css` + CSS Modules per component

## Getting started

Node 22+ and npm are required. On this machine Node lives at `~/.local/node/bin`:

```sh
export PATH="$HOME/.local/node/bin:$PATH"
npm install
npm run dev          # add --host to test from a phone on the same network
```

`npm run build` produces a static production bundle in `dist/`; `npm run preview`
serves it locally.

## How it works

- `src/App.jsx` owns all state: calculator inputs in a `useReducer`, UI flags in
  `useState`. Results are derived via `useMemo(() => calculate(...))` and never
  stored, which is what makes every metric update live.
- `src/lib/calculator.js` is a pure function holding all campaign math. Benchmark
  constants are flagged with `// ASSUMPTION` comments and live in `src/data/`.
- `src/data/templates.js` defines the six one-click campaign templates.
- `src/components/Report/ReportView.jsx` renders the report as an overlay in the
  same view. Charts use fixed pixel sizes and disabled animations so printing
  (the PDF download path) captures them correctly; `src/styles/print.css` hides
  the app chrome and unrolls the overlay so only the report prints.

## Conductor

`.conductor/settings.toml` prepends the Node path and runs the Vite dev server
on `$CONDUCTOR_PORT` with `--host`, so each workspace gets its own isolated,
LAN-accessible dev server.

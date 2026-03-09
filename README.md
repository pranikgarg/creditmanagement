# Credit Services Website (Vite + React)

This project implements a complete 5-page website structure with responsive
layout and image placeholders.

Pages included:

- Home
- About Us
- Services
- FAQ
- Contact Us

Additional routing:

- Individual service detail pages under `/services/:slug`

## Run locally

1. `npm install`
2. `npm run dev`
3. Open the local URL shown by Vite

## Build

- `npm run build`

## Where to edit content

- Core content data: `src/data/siteData.js`
- Page structure: `src/pages/*`
- Shared navigation/footer: `src/components/SiteLayout.jsx`
- Styling: `src/App.css`

# Isaac Joaquim — Developer Portfolio

A single-page, frontend-only Next.js portfolio. No backend, database, external APIs, icon packages, or font downloads.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm run start
```

## Personalise before publishing

1. Put your CV at `public/Isaac_Joaquim_CV.pdf`.
2. Replace the placeholder mobile screenshot with `public/images/expense-tracker-preview.png`.
3. In `src/app/page.tsx`, replace each project's `github` URL with its actual repository URL.
4. Replace `https://your-finance-demo.vercel.app` with the deployed finance app URL when available.
5. Review the project descriptions and technical claims for accuracy.

## Deploy

Push the folder to GitHub, import the repository into Vercel, and use the default Next.js settings. No environment variables are required.

## Notes

- The email copy button uses the browser Clipboard API and falls back to a mail link if clipboard access is unavailable.
- The mobile screenshot area displays a placeholder until the expected image is added.
- The portfolio itself does not make API requests.


## Interface features

- Light and dark themes, with the selected theme saved in the browser.
- System theme is used on the first visit when no preference has been saved.
- Technology lists use progressive disclosure: hover or keyboard focus to reveal on desktop, tap to expand on touch devices.
- Subtle transitions respect the operating system's reduced-motion preference.

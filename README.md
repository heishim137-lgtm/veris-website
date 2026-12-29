# VERIS Website

Official website for VERIS, a digital solutions studio. Built with React, TypeScript, Vite, Tailwind CSS and Framer Motion. Deployed as a static site on GitHub Pages.

## Project structure

```
veris-website/
├── .github/workflows/deploy.yml   GitHub Pages deployment
├── apps-script/Code.gs            Google Apps Script enquiry backend (deploy separately)
├── public/favicon.svg
├── src/
│   ├── components/                UI sections and components
│   ├── data/                      Content and project data
│   ├── lib/                       Config, validation, hooks
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── vite.config.ts
├── tailwind.config.js
└── package.json
```

## Local development

Requirements: Node.js 20 or later.

```bash
npm install
npm run dev
```

Open the local address shown in the terminal.

To test the enquiry form locally, copy `.env.example` to `.env.local` and set `VITE_ENQUIRY_ENDPOINT` to your deployed Apps Script URL. Never commit `.env.local`.

## Build

```bash
npm run build      # type-checks, then builds to dist/
npm run preview    # serves dist/ locally for a final check
```

## Deploy to GitHub Pages

1. Create a GitHub repository named `veris-website`. If you use a different name, update `base` in `vite.config.ts` to `/your-repo-name/` and update `og:url` in `index.html`.
2. Push the project to the `main` branch.
3. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
4. Go to **Settings → Secrets and variables → Actions → Variables** and add `VITE_ENQUIRY_ENDPOINT` with your Apps Script URL.
5. Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and publishes the site.
6. Your site will be at `https://YOUR-USERNAME.github.io/veris-website/`.

Commit the `package-lock.json` created by your first `npm install` so CI builds are reproducible.

## Google Apps Script enquiry backend

The enquiry form sends submissions to a Google Apps Script web app, which emails them to heishim137@gmail.com.

1. Go to script.google.com and create a new project.
2. Paste the contents of `apps-script/Code.gs`.
3. Click **Deploy → New deployment → Web app**.
4. Set **Execute as** to *Me* and **Who has access** to *Anyone*.
5. Copy the URL ending in `/exec`.
6. Open that URL in a browser. You should see `{"ok":true,...}`.
7. Add the URL to `.env.local` for local testing and to the GitHub variable for the live site.

If you change the budget or service options, update both `apps-script/Code.gs` and `src/data/content.ts` so they match exactly. If you create a new Apps Script deployment, the URL changes and the GitHub variable must be updated.

## Testing before launch

- Submit one real enquiry on the live site and confirm it arrives at heishim137@gmail.com.
- Check that empty fields, an invalid email and a short description show errors.
- Test on an iPhone and an Android phone.
- Turn on reduced motion and confirm the hero shows the static fallback.
- Open and close a project dialog with the button and the Escape key.

## Notes

- The portfolio projects are presented as previous work and demonstrations. Do not add invented testimonials, results or awards.
- The 3D hero loads only on desktop with motion enabled. Mobile and reduced-motion users see a lightweight CSS version.
- The Open Graph image is not yet included. Add one to `public/` and reference it in `index.html` before sharing the link widely.

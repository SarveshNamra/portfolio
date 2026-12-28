# Sarvesh Namra — Portfolio

A responsive, single-page developer portfolio built with React, Vite, custom CSS, Framer Motion and Lucide icons.

## Features
- Distinctive editorial visual direction with a warm neutral palette and acid-green accent
- Light/dark theme toggle with preference persisted in `localStorage`
- Respects the operating system theme on first visit
- Responsive navigation and mobile menu
- Project, skills, experience, education and contact sections
- Reduced-motion support
- SEO and social preview metadata

## Before publishing
1. Open `src/contact.js`.
2. Add your preferred public email and phone number.
3. Add your résumé URL in `resume` if you want a résumé download link.
4. Add GitHub repository URLs for NeuroGenAI and CodeBuddy when confirmed.
5. Verify all project descriptions and dates.

No private contact details are included by default.

## Local development
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Deploy to Vercel
1. Push this project to a public GitHub repository named `portfolio`.
2. In Vercel, choose **New Project** and import `SarveshNamra/portfolio`.
3. Keep the detected Vite preset. Build command: `npm run build`; output directory: `dist`.
4. Deploy.

Vercel's Git integration can deploy each production-branch push automatically.

## Hallmark design brief
The visual system follows a Hallmark-inspired build brief: define the page's purpose and palette first, compose a distinctive hero, use project-specific visual treatments rather than generic feature cards, then check responsive layouts and interaction states. The Hallmark skill itself can be installed with:
```bash
npx skills add nutlope/hallmark -g
```

For Hallmark's rendered lint, install `puppeteer-core` and have Chrome available, then run:
```bash
node skills/hallmark/scripts/sloplint.mjs ./index.html --render
```
This project archive does not include the Hallmark skill scripts; install the upstream skill separately to run its official checks.

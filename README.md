# Adhavan T S B — Portfolio

A single-page portfolio for Adhavan T S B, built with Next.js 15. The site uses a fixed dark stage with five horizontally sliding sections: Overview, Tech Stack, Projects, Experience and Get In Touch.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

```bash
npm run dev      # development server
npm run build    # production build
npm run lint     # ESLint
npm start        # serve the production build
```

## Structure

- `src/app/[[...section]]/page.tsx` — optional catch-all route for `/`, `/tech-stack`, `/projects`, `/experience`, `/contact`.
- `src/components/Portfolio.tsx` — header, stage navigation, panels, carousels and project dialog.
- `src/lib/content.ts` — profile, projects, tech stack, experience and contact content.
- `src/app/globals.css` — design tokens, stage animation, panel layouts and responsive rules.
- `public/adhavan-cutout.png` — portrait used on the Overview panel.
- `public/adhavan-avatar.jpg` — header avatar.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected framework preset as **Next.js**.
4. Deploy with the default build command (`npm run build`) and output settings.

No environment variables are required.

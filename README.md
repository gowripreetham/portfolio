# Gowri Preetam Gunisetty — Portfolio

Retro arcade-themed portfolio site built with Next.js 15 (App Router, TypeScript).
Pixel-perfect port of an HTML/CSS prototype. No Tailwind — plain CSS Modules + CSS variables.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build for production

```bash
npm run build
```

Outputs a static site to `out/`. Deploy the `out/` directory anywhere —
Vercel, GitHub Pages, Netlify, or plain S3/CloudFront.

## Content

All copy lives in `content/*.ts`:

- `content/profile.ts` — name, bio, stats, contact links
- `content/projects.ts` — 3 project entries with full detail sections
- `content/experience.ts` — 2 RA experience entries with full detail sections
- `content/skills.ts` — power-up skill categories

To add a project, add an entry to `content/projects.ts` and create
`app/projects/<slug>/page.tsx` following the existing pattern.

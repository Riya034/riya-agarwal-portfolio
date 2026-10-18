# Riya Agarwal — Developer Portfolio

Premium, interactive personal portfolio built with **React**, **TypeScript**, **Vite**, **GSAP** (core + ScrollTrigger), and **React Three Fiber**. Showcases full-stack projects, skills, education, and contact details for SDE and internship applications (including Outbox Labs).

## Visual direction

Independent from the reference portfolio (no copied layouts, 3D character, or proprietary assets):

- **Palette:** Deep charcoal base (`#08090e`) with teal (`#5eead4`) and violet (`#a78bfa`) accents — high contrast, recruiter-friendly.
- **Typography:** Syne for display headings, DM Sans for body copy.
- **Motion:** GSAP entrance animations, pinned horizontal project scroll on desktop, scroll-triggered reveals; respects `prefers-reduced-motion`.
- **3D:** Original hero particle field + distorted orb; tech stack orbit of icosahedrons — lazy-loaded with CSS fallbacks when WebGL is unavailable.
- **Interaction:** Custom cursor on desktop, magnetic hover states on cards, animated loading screen.

All copy, projects, and links are driven from `src/data/content.ts`. Resume PDF lives at `public/Riya_Agarwal_Resume.pdf`.

## Features

- Cinematic hero with original 3D particle field and distorted orb
- GSAP scroll reveals and horizontal project showcase (desktop)
- Interactive tech stack section with WebGL orbit visualization
- Custom cursor (desktop, respects `prefers-reduced-motion`)
- Loading screen, responsive layout, SEO metadata
- Resume download from `public/Riya_Agarwal_Resume.pdf`

## Prerequisites

- Node.js 20+ recommended
- npm 10+

## Setup (Windows PowerShell)

```powershell
cd "C:\Users\DELL\Desktop\GITHUB RIYA PORTFOLIO\riya-portfolio"
npm install
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

## Scripts

| Command        | Description              |
|----------------|--------------------------|
| `npm run dev`  | Start dev server         |
| `npm run build`| Production build         |
| `npm run preview` | Preview production build |
| `npm run lint` | Run oxlint               |

## Deploy (Vercel)

1. Push this folder to a GitHub repository (when you are ready).
2. Sign in at [vercel.com](https://vercel.com) and **Add New Project**.
3. Import the repo; set **Root Directory** to `riya-portfolio` if the repo contains other folders.
4. Framework preset: **Vite** — build command `npm run build`, output directory `dist`.
5. Deploy.

## Deploy (Netlify)

1. Build locally: `npm run build`
2. In [Netlify](https://www.netlify.com), create a site from Git or drag-and-drop the `dist` folder.
3. Build settings: command `npm run build`, publish directory `dist`.

## Updating content

Edit `src/data/content.ts` for projects, skills, links, and copy. Replace `public/Riya_Agarwal_Resume.pdf` when your resume changes.

## License

Personal portfolio — © Riya Agarwal. Code is yours to use and deploy for your career site.

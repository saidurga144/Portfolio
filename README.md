# Sai Kumar Dungala — Portfolio

An editorial, responsive portfolio. The existing page remains HTML/CSS with browser JavaScript, while the Projects section mounts a React + TypeScript TiltStackScroll component powered by GSAP ScrollTrigger.

## Run locally

```powershell
npm install
npm run dev
```

Open the URL printed by Vite. It starts at port 4173 and advances to the next available port if needed. Create a production build with `npm run build`.

The résumé PDF is included at `public/assets/Sai-Kumar-Dungala-Resume.pdf`. The contact form opens a prefilled email in the visitor’s email app; it does not submit data to a server.

## Component setup

Reusable UI components live in `components/ui`, the shadcn/ui component convention configured by `components.json`. Vite, TypeScript, React, GSAP, and Tailwind CSS utilities are configured for the project. Tailwind preflight is intentionally omitted so it does not reset styling across the existing non-React sections.

The Projects stack embeds the actual deployed pages for AgriPredict AI, RagWise, and LinkArmor. Insprizy remains an explicit unavailable state because its supplied URL returned `404_DEPLOYMENT_NOT_FOUND`; its purpose and features are not inferred. Each project CTA opens its supplied URL in a new tab.

The deployment URLs and showcase copy are in `src/main.tsx`. The social profile URLs and a CGPA were not present in the material used for this portfolio.

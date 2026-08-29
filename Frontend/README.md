# Mitra Tech Integrasi Website

Corporate website for CV Mitra Tech Integrasi, built with React, Vite, React Router, and Tailwind CSS.

## Local development

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run lint
npm run build
```

## Content notes

- Company and project content is centralized in `src/data/company.js`.
- Contact email and phone number are placeholders and must be replaced before launch.
- Contact and newsletter forms are intentionally demo-only until a backend or CRM endpoint is configured.
- Production hosting must rewrite unknown application routes to `index.html` so React Router can resolve direct links.

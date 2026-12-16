# Lumen — AI Writing Assistant (React + Vite)

A frontend-only React landing page for **Lumen**, a fictional AI writing assistant that turns rough notes into clear emails, summaries, and study material — built with a **Neo-Brutalist** UI and clean component architecture.

## Highlights

- **Component-Driven Architecture:** Clean functional components (`Navbar`, `Hero`, `ChatDemo`, `FeaturesAndSteps`, `Pricing`, `TestimonialsAndFaq`, `FooterSignup`) backed by structured mock data (`src/data/mockData.js`).
- **Async Stream Cleanup:** `Hero` and `ChatDemo` manage typing timers with `useEffect` cancellation flags so rapid clicks never cause overlapping text.
- **Interactive UI:** Prompt-driven chat demo with typing dots and copy button, Monthly/Yearly (`-20%`) pricing toggle, testimonial carousel, single-open FAQ accordion, email validation, and Light/Dark theme persistence.

## Run Locally

```bash
npm install
npm run dev
```

## Production Build & Deploy

```bash
npm run build
```

Outputs static assets to `dist/` with relative paths (`base: './'`), ready for **GitHub Pages**, **Netlify**, or **Vercel**.

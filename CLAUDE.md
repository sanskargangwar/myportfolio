# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Vite dev server
- `npm run build` — production build to `dist/`
- `npm run preview` — serve the production build
- `npm run lint` — ESLint (flat config in `eslint.config.js`; `no-unused-vars` ignores names starting with a capital letter or `_`, and `motion`, because core ESLint can't see `<motion.div>` as a usage)

There is no test suite. A plan for further improvements is in [docs/IMPROVEMENT_PLAN.md](docs/IMPROVEMENT_PLAN.md).

## Architecture

Single-page React 19 + Vite 7 portfolio (JavaScript/JSX, no TypeScript, no router). Styling is Tailwind CSS v4 via the `@tailwindcss/vite` plugin (`@import "tailwindcss"` in `src/index.css`, no `tailwind.config`); brand colour and font tokens live in the `@theme` block there (`font-bangers`, `brand-teal`, …).

- [src/App.jsx](src/App.jsx) renders one long page: `CustomCursor`, `Navbar`, `MusicPlayer`, an `IntroAnimation` overlay (shown once per session via `sessionStorage`, skippable, skipped for `prefers-reduced-motion`), then `<main>` with Home → About → Skills → Projects → Experience → Education → Contact, then `Footer`. `Home` takes `introDone` and holds its hero animations until the intro finishes.
- **Content is data-driven.** Resume-derived content (skills, experience, projects, education, certifications) lives in [src/data/content.js](src/data/content.js); identity, socials, resume path and nav items live in [src/data/siteConfig.js](src/data/siteConfig.js). Edit those rather than the section components. An `experiences` entry has either flat `points` or a `projects: [{ name, points }]` array (Savitron uses the latter, rendered as sub-sections by `Experience.jsx`). `index.html` (meta tags, JSON-LD), `public/sitemap.xml` and `public/robots.txt` hard-code the site URL separately — keep them in sync with `SITE_URL`.
- [src/sections/](src/sections/) holds the page sections; each root element has an `id` that must match a `navItems[].id` in `siteConfig.js` (`home`, `about`, `skills`, `projects`, `experience`, `education`, `contact`). Navigation is plain anchor links (`#id`) in `OverlayMenu`, `Footer` and the hero. `Navbar` also uses an `IntersectionObserver` on `#home`.
- [src/components/](src/components/) holds cross-cutting UI (cursor, intro, music player, navbar/overlay menu, particles background, `SocialLinks`). [src/hooks/useMediaQuery.js](src/hooks/useMediaQuery.js) is the one media-query hook.
- Animation uses Framer Motion for reveal/hover effects and GSAP (with `gsap/MorphSVGPlugin`, public since gsap 3.13 — keep `gsap` ≥ 3.13) only in `IntroAnimation`.
- Static files in [public/](public/) are served by absolute path: `resume.pdf`, `certificates/*.pdf`, `favicon.png`, `og-image.png`, and the `MusicPlayer` mp3 playlist (hard-coded `/*.mp3` names; `preload="none"`). Images imported by components live in `src/assets/` as `.webp` (the `.png` testimonial avatars `m1`/`m2`/`w1` are only used by the unrendered `Testimonials`).

## Gotchas

- **Contact form** ([Contact.jsx](src/sections/Contact.jsx)) sends through EmailJS using `VITE_EMAILJS_SERVICE_ID` / `VITE_EMAILJS_TEMPLATE_ID` / `VITE_EMAILJS_PUBLIC_KEY` (see `.env.example`; Vite inlines them at build time, so the host must have them set when building). With any of them missing it falls back to a `mailto:` link, so the form is never silently broken. The SDK is dynamically imported on submit. Template variables: `from_name`, `reply_to`, `message`, `to_name`.
- Filenames are case-sensitive on the Linux deploy host (Render) but not on Windows, where this is developed — match case exactly in asset imports and `public/` paths.
- `FinalDegree.pdf` (provisional degree certificate) is intentionally **not** published: it contains the owner's father's name and roll/enrollment numbers. The degree appears on the site as text only.
- The three older project cards map to repos whose names differ from the old links: BUY SOME → `Ecommerce`, JobX → `JobPortal`, CodeBot → `codebot` (the previously linked `AI-Ecommerce` and `Jobx` returned 404).
- `src/sections/Testimonials.jsx` is kept but not rendered (the original quotes were template placeholders). Add real ones before wiring it back into `App.jsx` and `navItems`.

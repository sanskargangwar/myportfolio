# Sanskar Gangwar — Portfolio

Personal portfolio of **Sanskar Gangwar**, Full Stack Developer (React · Node.js · Python · PostgreSQL).

**Live:** https://myportfolio-nd15.onrender.com/

## Sections

Home · About · Skills · Projects · Experience · Education & Certifications · Contact

- **Projects** — FAB – Finance Automation Builder and Recon – GST Reconciliation Platform (both Savitron AI), Interview Pilot, Resume Builder, BUY SOME (AI e-commerce), JobX (job portal) and CodeBot, each with a description, tech stack and GitHub / live-demo links.
- **Experience** — Savitron AI Pvt. Ltd. (FAB and Recon) and Tech Vision Technologies.
- **Education & Certifications** — B.Tech CSE, plus the Savitron internship certificate and the GeeksforGeeks Full Stack bootcamp certificate (PDFs in `public/certificates/`).
- **Contact** — message form delivered through EmailJS, with a `mailto:` fallback.

## Tech stack

React 19 · Vite 7 · Tailwind CSS v4 · Framer Motion · GSAP (intro) · EmailJS

## Getting started

```bash
npm install
npm run dev       # dev server
npm run build     # production build -> dist/
npm run preview   # serve the production build
npm run lint
```

## Contact form setup (EmailJS)

1. Create an EmailJS email service and template at https://dashboard.emailjs.com.
2. Use these variables in the template: `{{from_name}}`, `{{reply_to}}` (set as Reply-To), `{{message}}`, `{{to_name}}`.
3. Copy `.env.example` to `.env` and fill in `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` and `VITE_EMAILJS_PUBLIC_KEY`.
4. Set the same three variables in your hosting provider (e.g. Render) — Vite inlines them at build time, so rebuild after changing them.

Without these variables the form still works: it opens the visitor's email app with the message pre-filled.

## Updating content

- Resume-driven content (skills, experience, projects, education, certifications): [`src/data/content.js`](src/data/content.js)
- Name, email, socials, nav items, resume path: [`src/data/siteConfig.js`](src/data/siteConfig.js)
- Page title / meta / Open Graph / JSON-LD: [`index.html`](index.html)
- Resume PDF: replace `public/resume.pdf` (keep the filename).

## Author

**Sanskar Gangwar** — [GitHub](https://github.com/sanskargangwar) · [LinkedIn](https://www.linkedin.com/in/sanskar-gangwar-b061192a9/)

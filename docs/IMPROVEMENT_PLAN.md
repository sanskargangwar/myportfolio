# Portfolio improvement plan

## Context
The portfolio (React 19 + Vite 7 + Tailwind v4, single page) looks polished but has gaps found in an audit: template leftovers (fake testimonials, "Gaurav" names), a contact form that can't receive a message and fakes its success state, a broken favicon, about 34 MB of audio and about 11 MB of images, missing SEO tags, accessibility problems, and dead code or dependencies. This plan fixes all of that in four ordered phases (content & bugs, SEO & accessibility, performance, cleanup). Each phase can be committed on its own.

Decisions already made with the user: switch the contact form to EmailJS, keep the music player but lighten it, hide the Testimonials section, and do all four areas.

## Phase 1: Content & bugs (highest value)
1. **Contact form → EmailJS** ([src/sections/Contact.jsx](src/sections/Contact.jsx))
   - Replace the Zoho hidden-iframe form with `@emailjs/browser` (`emailjs.send`). Remove `emailjs-com`, the Zoho constants (`XN_QS_JSDP`, etc.), `RETURN_URL`, the honeypot and `zc_gad` fields, and the iframe.
   - Fields: name, email (`type="email"`, required), message (textarea, required). Phone and company become optional or are dropped.
   - Set `status` from the real promise result, so the existing `error` branch is reachable. Clear the form only on success.
   - Add `id`/`htmlFor` on every label, `autocomplete`, and `role="alert"` or `aria-live` on the status text.
   - Read the service, template and public keys from `import.meta.env.VITE_EMAILJS_*`. Add a `.env.example`; `.env` is already gitignored. **The user must supply the EmailJS keys.**
2. **Names and wrong text**
   - [Home.jsx:215](src/sections/Home.jsx#L215): alt text "Gaurav Gupta avatar" → "Sanskar Gangwar".
   - Align the role title across Home, About and Experience, and the skills list between About and Skills.
   - Fix typos: "PL/SQl" in Skills; Experience wording and date formats.
   - [About.jsx:63](src/sections/About.jsx#L63): remove "Fresher", since Experience lists two internships.
3. **Testimonials hidden**: remove `<Testimonials />` from [App.jsx](src/App.jsx) and the menu item from [OverlayMenu.jsx](src/components/OverlayMenu.jsx). Keep the component file and delete its unused `w2` import so lint passes.
4. **Projects** ([Projects.jsx](src/sections/Projects.jsx)): add a short description, tech-stack chips and a live-demo link per project. Pause auto-rotation on hover or focus and add dots or arrows. Ask the user for the descriptions and URLs. Fix the white-on-orange contrast.
5. **Navigation and head**
   - Favicon: move `Capture.png` to `public/capture.png`, or fix the path in [index.html](index.html).
   - Add `scroll-behavior: smooth` in `index.css`.
   - Put the resume link in the navbar menu and footer, and give the download a proper filename (`Sanskar_Gangwar_Resume.pdf`).
   - Add a visible email or `mailto:` link in Contact and the footer.
5b. **Intro**: `Home` receives `introDone` but ignores it. Either use it to delay the hero animations, or drop the prop. Add a skip button and let the intro show only once per session (`sessionStorage`).

## Phase 2: SEO & accessibility
1. [index.html](index.html): add a meta description, Open Graph and Twitter tags (with a share image in `public/`), `theme-color`, a canonical link, JSON-LD `Person`, a `<noscript>` message, and a better `<title>`. Add `public/robots.txt` and `sitemap.xml`.
2. Landmarks and headings: wrap the sections in `<main>` in [App.jsx](src/App.jsx), keep a single `<h1>` (Home), and use `h2` for the intro and footer. Add `aria-label` to the nav.
3. [OverlayMenu.jsx](src/components/OverlayMenu.jsx): add `role="dialog"`, `aria-modal`, an Escape handler, focus trap and body scroll lock. Keep the music widget below the overlay.
4. [Navbar.jsx](src/components/Navbar.jsx): keep it visible while it has keyboard focus, and restore a visible focus ring on the menu button and form inputs.
5. Alt text: remove `aria-hidden` from the About image wrapper, give the logo and contact images proper or empty alts, and use `<ul>` semantics for the skills marquee.
6. Add a `prefers-reduced-motion` media query to `index.css` and gate the particles, pulsing blobs, cursor glow, project auto-rotation and intro on it (a shared `useReducedMotion` hook, Framer Motion has one).
7. Fix [Testimonials.jsx](src/sections/Testimonials.jsx) heading `animate` → `whileInView` for when the section comes back.

## Phase 3: Performance
1. **Images**: convert `Logo.png`, `avator.png`, `Astra.png`, `photo3.png` and `photo2.png` to WebP at displayed size. Logo only needs about 64px. Delete the unused `photo2.jpg`, `photo1.jpeg` and `Capture.png` (once moved to public), and the unused `App.css`. Add `loading="lazy"` and `decoding="async"` below the fold, `width` and `height` everywhere, and don't load the hero avatar on mobile (`hidden lg:block` still downloads it).
2. **Audio** ([MusicPlayer.jsx](src/components/MusicPlayer.jsx)):
   - Set `preload="none"`.
   - Remove the global ArrowUp/ArrowDown `preventDefault` (lines 122-136); scope shortcuts to when the widget has focus.
   - Make pause→play resume without reloading `src`.
   - Remove the 250ms delay before `play()` and the double-fire on touch.
   - Transcode the mp3s to about 96 kbps mono/stereo. Tell the user the tracks appear to be commercial songs and that copyright is their call.
3. **Canvas and effects**:
   - [ParticlesBackground.jsx](src/components/ParticlesBackground.jsx): pause with `IntersectionObserver`, handle `devicePixelRatio`, drop `shadowBlur`, reduce the count on mobile, and size from the container instead of `innerHeight`.
   - [CustomCursor.jsx](src/components/CustomCursor.jsx): use refs plus `requestAnimationFrame` instead of per-mousemove `setState`, and render only when `(pointer: fine)` matches.
   - [Skills.jsx](src/sections/Skills.jsx): stop the `requestAnimationFrame` marquee when off-screen, and move the skills array to module scope.
   - Remove the animated 400% gradient on the root in [App.jsx](src/App.jsx) if every section is opaque.
4. **Bundle**: lazy-load below-the-fold sections with `React.lazy`/`Suspense`, and load the `gsap` MorphSVG intro on demand. Self-host or trim the Google Fonts weights.

## Phase 4: Code cleanup
1. Create `src/data/siteConfig.js` for name, role, email, resume path, socials and menu items. Use it in Home, Footer, OverlayMenu, Contact and `index.html` meta, and remove the duplicated `socials` and `glowVariants`.
2. Add a shared `useMediaQuery` hook and use it in [Projects.jsx](src/sections/Projects.jsx), [Experience.jsx](src/sections/Experience.jsx) and [OverlayMenu.jsx](src/components/OverlayMenu.jsx).
3. In [src/index.css](src/index.css): add an `@theme` block with brand colour tokens (`#302b63`, `#00bf8f`, `#1CD8D2`) and font families (this also makes `font-bangers` work, or remove the class). Delete the unused `.animate-gradient`, `.animate-fadeInUp` and `.floating-card`. Rework the `overflow-x: clip` hack, and fix the Experience card width on 375px screens ([Experience.jsx:80](src/sections/Experience.jsx#L80)).
4. Remove unused dependencies from [package.json](package.json): `emailjs-com`, `locomotive-scroll`, `react-router-dom`, `autoprefixer`, `postcss`. Rename the package from the Vite default.
5. Run `npm run lint` and fix the errors, e.g. the `exhaustive-deps` warning in `IntroAnimation`.
6. Rewrite [README.md](README.md): correct tech stack (EmailJS), sections list, env vars needed, and real screenshots. Update [CLAUDE.md](CLAUDE.md) gotchas (contact form, favicon, case-sensitivity note stays).

## Inputs needed from the user during execution
- EmailJS service, template and public key (and the template variables, or I'll document the ones to create).
- Project descriptions and live-demo URLs.
- Your public contact email.
- Which music tracks to keep.

## Verification
- `npm run lint` and `npm run build` pass with no errors.
- `npm run dev` and a manual check in the browser:
  - Contact: submit with valid and invalid input; a real email arrives; a forced failure (bad key) shows the error state.
  - Nav: every menu link scrolls to its section, Escape closes the menu, and Tab stays inside the open menu.
  - The arrow keys scroll the page and the form still works while music plays.
  - The favicon shows, and `view-source` has the meta tags (check Open Graph with a link preview tool).
  - The intro skips and shows only once per session.
  - Emulate prefers-reduced-motion in DevTools: animations stop.
  - Mobile emulation at 375px: no horizontal scroll, and the music widget doesn't cover the submit button.
- Lighthouse (mobile) before and after, recording Performance, Accessibility and SEO scores. Check Network: no mp3 request before play, and the page weight drops from about 45 MB.
- `npm run preview` of the production build, then deploy to Render and check that all asset paths resolve on the case-sensitive host.

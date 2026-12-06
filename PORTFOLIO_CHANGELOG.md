# Portfolio Website Build Log & Summary of Additions

This document records all files, design tokens, components, data structures, and interactive features created for **Prateek Kumar's Personal Portfolio Website** (`c:\Users\HP\OneDrive\Desktop\NewPortfolio`).

---

## 1. Project Initialization & Configuration

- **[package.json](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/package.json)** — Configured React 19, Vite 6, Tailwind CSS v4 (`@tailwindcss/vite`), Framer Motion, and Lucide React.
- **[vite.config.js](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/vite.config.js)** — Enabled `@vitejs/plugin-react` and `@tailwindcss/vite`.
- **[index.html](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/index.html)** — Added semantic page title, meta description, Google Fonts (`Newsreader`, `Plus Jakarta Sans`, `IBM Plex Mono`), and an inline pre-hydration script to apply the saved `portfolio-theme` from `localStorage` without flash of wrong theme.

---

## 2. Design System & Styling

- **[src/styles/globals.css](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/styles/globals.css)** — Defined CSS custom properties for both mandatory palettes, smooth theme-switching transitions, editorial serif/sans/mono typography rules, custom scrollbar, and `prefers-reduced-motion` support:
  - **Classic Academia (Light Theme — Default)**:
    - Main background: `#F1E8D8`
    - Primary text / Deep Navy: `#263D50`
    - Secondary accent / Dusty Blue: `#8C9BA3`
    - Highlight / Antique Champagne: `#B6A27C`
    - Body text / Charcoal: `#343434`
  - **Black Academia (Dark Theme)**:
    - Main background: `#171D25`
    - Secondary background: `#253343`
    - Card background: `#202832`
    - Primary text / Warm Ivory: `#E9E1D2`
    - Secondary text: `#B5B5B0`
    - Accent / Antique Gold: `#C2A875`
    - Borders: `#39434D`

---

## 3. Resume Data & Custom Hooks

- **[src/data/portfolioData.js](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/data/portfolioData.js)** — Structured the exact resume PDF facts into normalized data (zero fabricated metrics, links, or claims):
  - **Personal Info**: Prateek Kumar, Full Stack AI Engineer, Chandigarh, India, `+91 98789 41009`, `prateekunique17@gmail.com`, `github.com/prateekunique17`, `linkedin.com/in/prateekunique17`.
  - **Experience**: Skillcraft (`Jun 2026 – Jul 2026`), InAmigos (`May 2026 – Jun 2026`), Evolve AI — University AI Society (`Nov 2025`).
  - **Projects**: `Gap2Growth`, `MediQueue` (In Development), `Monager` (`Apr 2026`) with exact GitHub links and technology stacks.
  - **Hackathons & Achievements**: Envox AI Hackathon (Winner, 400+ participants, ₹7,000 prize), DataLens Hackathon (Winner), Watch The Code 2026 (Top 5 Finalist, NIT Haldwani, 100+ teams), Finvasia Hackathon (Top 10 Finish, 100+ competing teams), Startup Sprint @ IIT Ropar (Top 10 Finalist), Cosmicathon @ Thapar (Top 10).
  - **Skills**: Categorized into Programming Languages, Frontend Development, Backend Development, Databases & Vector Stores, AI & Machine Learning, and Developer Tools & Platforms.
  - **Education**: Chitkara University, Rajpura, Punjab — B.E. Computer Science & Engineering, specialization in Artificial Intelligence & Machine Learning (Expected Graduation: 2029).
- **[src/hooks/useTheme.js](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/hooks/useTheme.js)** — Manages light/dark state, updates `html.dark`, and persists choice in `localStorage`.
- **[src/hooks/useActiveSection.js](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/hooks/useActiveSection.js)** — Tracks scroll position to highlight the active section in the sticky navigation bar.

---

## 4. Layout & Page Components

- **[src/layouts/MainLayout.jsx](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/layouts/MainLayout.jsx)** — Root layout wrapping `Navbar`, `<main>`, and `Footer` inside Framer Motion's `<MotionConfig reducedMotion="user">`, plus a keyboard skip-to-content link.
- **[src/components/Navbar.jsx](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/components/Navbar.jsx)** — Sticky editorial navigation bar with `PK` monogram, smooth-scrolling links, Framer Motion `layoutId` active indicator, Resume download CTA, Theme toggle, and accessible mobile drawer menu.
- **[src/components/ThemeToggle.jsx](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/components/ThemeToggle.jsx)** — Light/dark theme button using Lucide `Sun` and `Moon` icons.
- **[src/components/SectionHeading.jsx](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/components/SectionHeading.jsx)** — Reusable architectural section header with numbered section index, eyebrow label, serif heading, and optional subtitle.
- **[src/components/Hero.jsx](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/components/Hero.jsx)** — Editorial masthead bar, line-by-line animated serif headline, intro copy, "Explore My Work" & "Download Resume" CTAs, GitHub/LinkedIn/email links, and a parallax-accented Curriculum Summary folio card.
- **[src/components/About.jsx](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/components/About.jsx)** — Magazine-style narrative with pull-quote, drop-cap opening paragraph, and a 4-pillar architectural index grid.
- **[src/components/Experience.jsx](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/components/Experience.jsx)** & **[src/components/ExperienceTimeline.jsx](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/components/ExperienceTimeline.jsx)** — Scroll-animated vertical timeline spine with experience cards, duration badges, responsibilities, and stack tags.
- **[src/components/Projects.jsx](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/components/Projects.jsx)**, **[src/components/ProjectCard.jsx](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/components/ProjectCard.jsx)**, & **[src/components/ProjectModal.jsx](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/components/ProjectModal.jsx)** — Interactive 3-column project dossier grid with hover plate zoom and an accessible case-study modal (`Escape` key and backdrop click support) displaying full overview, problem statement, architecture capabilities, technologies, and verified GitHub links.
- **[src/components/Achievements.jsx](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/components/Achievements.jsx)** — Editorial awards grid with `requestAnimationFrame` count-up animations strictly tied to resume-verified figures (`400+` participants, `₹7,000` prize, `100+` teams).
- **[src/components/Skills.jsx](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/components/Skills.jsx)** — Interactive category tab filter (`All` plus each technical category) and clean typographic skill cards with Lucide icons and zero emojis or arbitrary progress bars.
- **[src/components/Education.jsx](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/components/Education.jsx)** — Academic record folio displaying Chitkara University, B.E. CSE (AI & ML), location, and expected graduation year (`2029`).
- **[src/components/Contact.jsx](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/components/Contact.jsx)** — Closing correspondence section with working `mailto:`, `tel:`, GitHub, LinkedIn, location, and resume download actions.
- **[src/components/Footer.jsx](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/components/Footer.jsx)** — Dynamic copyright year, social links, and smooth back-to-top button.
- **[src/App.jsx](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/App.jsx)** & **[src/main.jsx](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/main.jsx)** — Application composition and entry point.

---

## 5. Resume PDF Asset

- **[public/resume.pdf](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/public/resume.pdf)** — Generated single-page PDF faithfully preserving the exact content of the uploaded resume so the "Download Resume" buttons across the navbar, hero, and contact sections download a valid PDF file immediately.

---

## 6. Design, Illustration & Copy Refinement Pass (Human, Creative & Personal)

All original structure, section order, navigation links, interactive behaviors, resume PDF download, and Light/Dark Academia color palettes were preserved while transforming the visual language, copy, and interactivity:

- **Custom Editorial Illustrations ([src/components/Illustrations.jsx](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/components/Illustrations.jsx))**
  - Added `HeroDeskIllustration` — an editorial cartoon-style illustration of a developer working at a desk with a laptop, steaming coffee mug, stacked books, lamp glow, and floating idea doodles, themed via CSS variables for both Classic Academia (Light) and Black Academia (Dark).
  - Added `AboutNotebookIllustration` — open sketchbook, diagram doodle, and fountain pen complementing the About narrative.
  - Added `ProjectVignette` — bespoke illustrations for **Gap2Growth** (career roadmap & flag), **MediQueue** (clinic queue & heartbeat pulse), and **Monager** (Desk screen, Pocket phone, and savings coin).
  - Added `ContactPaperPlaneIllustration`, `HandDrawnUnderline`, `HandDrawnArrow`, and `SectionSparkle` with animated SVG `pathLength` draws on scroll.
- **Typography & Desktop Cursor Polish ([index.html](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/index.html), [src/styles/globals.css](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/styles/globals.css), [src/components/CustomCursor.jsx](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/components/CustomCursor.jsx))**
  - Added the `Caveat` Google Font (`.font-handwritten`) for sparing handwritten margin notes.
  - Reduced repetitive uppercase monospace labels and rigid boxed grid patterns across About, Experience, Achievements, Education, and Contact (while preserving the 3-column Skills card layout).
- **Hero Illustration & Cursor Update**
  - Expanded `HeroDeskIllustration` (`lg:col-span-6`, `520x440` viewBox) with an arched studio window, crescent moon & stars, swaying potted plant, articulated architect lamp, stacked hardcover books, steaming coffee mug, and floating idea doodles.
  - Removed `CustomCursor` so the browser uses the native pointer cleanly.
- **Humanized Copy & Understandable Project Explanations ([src/data/portfolioData.js](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/data/portfolioData.js), [src/components/ProjectCard.jsx](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/components/ProjectCard.jsx), [src/components/ProjectModal.jsx](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/components/ProjectModal.jsx))**
  - Rewrote Hero, About, Experience, Achievements, Skills, Education, and Contact text to read clearly, naturally, and conversationally without AI clichés.
  - Restructured every project card around plain-language answers (*What it is*, *The problem*, *Who it helps*, and *Why it's interesting*), added subtle interactive 3D pointer tilt on hover, and kept deeper technical stack details in `ProjectModal`.

---

## 7. Certificates Section & Public Assets

- **Public Certificate Files (`public/certificates/`)** — Copied all 20 certificate files (19 PDFs + 1 PNG) from `certificates/` into `public/certificates/` so they are served directly at `/certificates/<filename>`.
- **[src/components/Certificates.jsx](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/components/Certificates.jsx)** — Added an interactive Certificates section with category filter tabs (`All`, `Certifications & Bootcamps`, `Internships`, `Hackathons & Competitions`) and direct clickable links opening each certificate in a new tab.
- **[src/data/portfolioData.js](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/data/portfolioData.js)** & **[src/App.jsx](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/App.jsx)** — Added `Certificates` to navigation and page sections.

---

## 8. SEO, Vercel Analytics & Web3Forms Contact Backend

- **Vercel Analytics ([src/main.jsx](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/main.jsx), [package.json](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/package.json))** — Installed `@vercel/analytics` and mounted `<Analytics />`.
- **SEO, OpenGraph, Twitter & JSON-LD ([index.html](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/index.html))** — Added primary SEO meta tags, canonical URL, OpenGraph/Twitter Card tags, and accurate `schema.org/Person` + `SoftwareSourceCode` JSON-LD structured data.
- **Crawler & Verification Files** — Added [public/sitemap.xml](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/public/sitemap.xml), [public/robots.txt](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/public/robots.txt), and copied `public/googlec344f8898a3ac629.html`.
- **Web3Forms Messaging Backend ([src/components/Contact.jsx](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/src/components/Contact.jsx), [.env.example](file:///c:/Users/HP/OneDrive/Desktop/NewPortfolio/.env.example))** — Wired the **Let's Connect** form to `https://api.web3forms.com/submit` using `import.meta.env.VITE_WEB3FORMS_ACCESS_KEY` with loading, success, and error states.

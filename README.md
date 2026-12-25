# Jana Darwish — Front-End Portfolio

[![React](https://img.shields.io/badge/React-18%2B-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Utility--First-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-Build_Tool-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React Router](https://img.shields.io/badge/React_Router-Client_Routing-CA4245?style=flat-square&logo=reactrouter&logoColor=white)](https://reactrouter.com/)

A responsive, performance-conscious front-end engineering portfolio built with **React**, **React Router**, and **Tailwind CSS**. Designed to present production-minded UI engineering, responsive multi-device presentation, predictable client-side routing, accessible keyboard and focus patterns, and structured search metadata across a cohesive dark-mode visual system.

---

## Table of Contents

- [Architectural Overview](#architectural-overview)
- [Core Capabilities & UX Engineering](#core-capabilities--ux-engineering)
- [Routing & Layout Strategy](#routing--layout-strategy)
- [Design System & Accessibility](#design-system--accessibility)
- [SEO & Structured Metadata](#seo--structured-metadata)
- [Project Structure](#project-structure)
- [Local Development & Build](#local-development--build)
- [Content & Asset Maintenance](#content--asset-maintenance)
- [Contact & Profiles](#contact--profiles)

---

## Architectural Overview

The application is structured around clear separation between route orchestration, shared chrome (`Navbar` and `Footer`), and view-level composition (`Home`, `Projects`, and `NotFound`). State is kept localized and predictable:

- **Declarative Route Layouts (`App.jsx`):** Uses `SiteLayout` to configure route-specific header and footer behavior (`minimal` navigation mode, hidden navigation/footer chrome on fallback routes) without duplicating page wrappers.
- **Data-Driven Project Archive (`Projects.jsx`):** Centralizes project metadata—identifiers, domain categories, category filter arrays, desktop and mobile preview assets, technical tags, and live deployment URLs—to drive filtering, pagination, and alternating timeline rendering from a single source of truth.
- **Asset Bundling via Vite:** Imports static media and resume assets through ES module imports and `import.meta.glob` so Vite resolves paths reliably across development and production bundles.

---

## Core Capabilities & UX Engineering

### 1. Projects Archive, Filtering & Pagination (`/projects`)
- **Alternating Timeline Layout:** Renders project entries along a vertical gradient beam with alternating left/right positioning on desktop viewports and a single-column vertical flow on smaller screens.
- **Multi-Device Preview Mockups:** Pairs desktop (`16:10`) browser frames with overlapping mobile (`9:19`) viewports and hover scale transitions (`motion-reduce` respected).
- **Category Filtering & Safe Pagination:** Supports filtering across `All`, `E-Commerce`, `EdTech`, `Food & Ordering`, `Real Estate`, and `Web Apps`, while paginating the `All` view in balanced groups of three items (`PAGE_SIZE = 3`) with clamped page indices and smooth scroll transitions.

### 2. Custom CV Download Confirmation Flow
- **Theme-Consistent Modal Dialog:** Intercepts clicks on the CV action in `Navbar.jsx` to display a modal dialog styled with the application's dark surfaces and gradient borders rather than relying solely on native browser prompts.
- **Keyboard & Backdrop Dismissal:** Supports closing via the `Escape` key, backdrop click, or `Cancel` action, and triggers an explicit download of `Jana_Sami_Darwish_CV.pdf` upon confirmation.

### 3. Global Footer & Cross-Route Scroll-to-Top
- **Route-Independent Back-to-Top Action:** Uses an explicit scroll-to-top handler (`window.scrollTo({ top: 0, behavior: "smooth" })`) so returning to the top of the viewport works consistently on both `/` and `/projects` without depending on home-section anchor IDs.
- **Section Navigation & Social Links:** Provides quick section links, external profile links with `rel="noopener noreferrer"`, and dynamic copyright year rendering.

---

## Routing & Layout Strategy

| Route | View Component | Navigation (`Navbar`) | Footer (`Footer`) | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `/` | `Home` | Full section navigation + mobile drawer + CV modal | Enabled | Primary portfolio landing view and featured work |
| `/projects` | `Projects` | Minimal mode (Logo, **Back to Home**, CV modal) | Enabled | Filterable and paginated archive of builds |
| `*` | `NotFound` | Hidden | Hidden | Dedicated fallback view for unmatched routes |

---

## Design System & Accessibility

- **Color & Surface Hierarchy:** Deep obsidian backgrounds (`#050508`, `#06080F`, `#0B0D14`) paired with high-contrast typography and accent borders in magenta (`#E800FF` / `#D946EF`), violet (`#8B5CF6`), and blue (`#438BFF`).
- **Keyboard & Focus Management:** Includes visible `focus-visible` focus rings, semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`, `<section>`, `<figure>`), `aria-label` / `aria-labelledby` attributes, and `Escape` key dismissal for overlays.
- **Reduced Motion Support:** Honors `prefers-reduced-motion` media queries and `motion-reduce` utility classes on animations and transitions.

---

## SEO & Structured Metadata

`index.html` is configured with foundational metadata and structured data:
- Standard meta tags (`charset`, `viewport`, `description`, `robots`) and canonical link (`<link rel="canonical" ... />`).
- Open Graph (`og:*`) and Twitter Card (`twitter:*`) metadata for rich social link previews.
- JSON-LD (`application/ld+json`) graph defining `Person` and `WebSite` entities, skills, and profile links.

---

## Project Structure

```text
PORTFOLIO/
├── api/
├── public/
├── src/
│   ├── assets/
│   │   ├── images/
│   │   └── Jana_Sami_Darwish_CV.pdf
│   │
│   ├── Components/
│   │   ├── home/
│   │   │   ├── ContactSection.jsx
│   │   │   ├── ExpertiseSection.jsx
│   │   │   ├── HeroSection.jsx
│   │   │   ├── ProcessSection.jsx
│   │   │   ├── SelectedWork.jsx
│   │   │   ├── ServicesSection.jsx
│   │   │   └── TestimonialsSection.jsx
│   │   │
│   │   ├── layout/
│   │   │   ├── Footer.jsx
│   │   │   └── Navbar.jsx
│   │   │
│   │   └── CursorGlow.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   └── Projects.jsx
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

---

## Local Development & Build

### Prerequisites
- **Node.js** (LTS recommended) and **npm**

### Commands

```bash
# Install project dependencies
npm install

# Start the local Vite development server
npm run dev

# Create an optimized production bundle
npm run build

# Locally preview the production build
npm run preview
```

---

## Content & Asset Maintenance

1. **Adding or Updating Projects:** Add or modify entries in `PROJECTS_LIST` inside `src/pages/Projects.jsx` (including `title`, `summary`, `categoryLabel`, `categories`, `desktopImage`, `mobileImage`, `tags`, and `liveUrl`).
2. **Updating the Resume:** Replace `src/assets/Jana_Sami_Darwish_CV.pdf` and verify the downloaded filename in `Navbar.jsx`.
3. **Production URLs & Metadata:** Update canonical, Open Graph, Twitter, and JSON-LD URLs in `index.html` to match the live production domain prior to deployment.

---

## Contact & Profiles

- **Email:** [jdarwish213@gmail.com](mailto:jdarwish213@gmail.com)
- **GitHub:** [https://github.com/jdarwish213-star](https://github.com/jdarwish213-star)

---

© Jana Darwish. All rights reserved.
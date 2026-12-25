# Jana Darwish — Front-End Portfolio

A responsive React and Tailwind CSS front-end portfolio showcasing selected web interfaces, service offerings, build workflow, and a custom CV download modal, deployed on Vercel.

## Protocol & Architecture Overview

This project follows a structured front-end protocol designed for clean separation of concerns, predictable routing, and production readiness:

* **Routing & Layout Protocol:** Client-side navigation is handled via React Router DOM (`Home`, `Projects`, and a standalone `NotFound` view rendered without header or footer), paired with shared `Navbar`, `Footer`, and `CursorGlow` UI elements.
* **Section & Component Protocol:** Landing page sections are modularized under `src/Components/home/` (`HeroSection`, `ServicesSection`, `SelectedWork`, `ExpertiseSection`, `ProcessSection`, `TestimonialsSection`, and `ContactSection`) for easy maintenance and reuse.
* **Asset & Media Protocol:** Visual assets use optimized `.webp` images and a bundled CV PDF (`src/assets/Jana_Sami_Darwish_CV.pdf`), while static SEO and crawler files (`robots.txt`, `sitemap.xml`, `llms.txt`) live in `public/`.
* **SEO & Discoverability Protocol:** `index.html` includes canonical metadata, Open Graph/Twitter tags, and structured JSON-LD data pointing to `https://jana-darwish-portfolio.vercel.app/`.
* **Deployment & Verification Protocol:** Changes are pushed to `main` on GitHub and built on Vercel, where exact file-path casing (`ALhallaj.webp`) and clean builds are verified before release.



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
# Portfolio redesign: decisions

Decisions agreed during the redesign interview (December 2026). Content comes from the CV
(`assets/cv/`); the visual direction follows the dark-blue portfolio mockup.

## Positioning & language
- **English only**, matching the CV and reaching international recruiters.
- Title: **"Full-Stack Developer"**, as on the CV. No "backend-focused" label and no "UI/UX Designer".
- Audience: full-time roles first, freelance clients second. Primary CTA is **Download CV**, secondary **Contact Me**.

## Tech
- Plain **HTML/CSS/JS**, no build step, served by GitHub Pages (and nginx via Docker).
- Files: `index.html`, `projects.html`, `css/style.css`, `js/data.js` (all content), `js/main.js` (rendering).
- To add or edit a project, experience entry or skill, edit **`js/data.js`** only.
- Style guide: background `#0B1B2B`, primary `#3B82F6`, text `#FFFFFF`, secondary text `#94A3B8`,
  cards `#10253D`; headings **Montserrat**, body **Inter**. Skill icons from the Devicon CDN.

## Page structure (index.html)
Hero → Featured Projects (6) → Skills → About + stats → Experience timeline → Services (4) → CTA → Contact → Footer.
- **Experience timeline** added (not in the mockup): it is the strongest part of the CV.
- **Testimonials removed**: no real testimonials yet. Add them back only with real quotes.
- **Skills** are icon grids per category, **no percentage bars**.
- Mockup panels "Style Guide" and "Responsive View" are presentation only, not page sections.
- Hero photo: transparent PNG `assets/img/profile.png`.
- About stats (from CV): 10+ apps · 500K+ API req/month · 100K+ WA msgs/day · 40% faster APIs.
- Services: Backend & API Development, Full-Stack Web & Mobile, System Integration, Database & Performance.

## Projects (projects.html)
Filters: **All · Web Apps · Mobile Apps · Backend & Integration · Personal** (a project can be in several).
Every card opens a **detail modal**: features, simple architecture flow, stack, links.

| Project | Year | Role | Client | Public link | Featured |
|---|---|---|---|---|---|
| Digital Promotion Platforms | 2020–2026 | Developer | 10+ brands · PT Missi Idea Selaras | – | ✓ |
| SIMPEL TKR | 2022 | Backend Developer | Perumdam Tirta Kerta Raharja (via HDI) | Google Play | ✓ |
| SIGANTENG | 2023 | Backend Developer | Perumda Tirta Benteng (via HDI) | Google Play | ✓ |
| SIMPEG | 2026 | Full-Stack (API, web, mobile) | Perumda Tirta Benteng (via HDI) | – (confidential) | ✓ |
| Contact Center VoIP | 2026 | Full-Stack | PT Flovy Kreasi Nusantara (via HDI) | – (confidential) | ✓ |
| LifeSchool | 2026 | Solo full-stack · owner | Own tutoring center | lifeschool.web.id | ✓ |
| SIMASPRO | 2025 | Full-Stack | Perumda Tirta Benteng (via HDI) | simaspro.tirtabenteng.co.id | |
| e-Procurement & e-Catalog | 2025 | Full-Stack | Perumda Tirta Benteng (via HDI) | eproc.tirtabenteng.co.id | |
| POSJOY | 2021–2022 | Backend (freelance) | Posjoy | – | |

HDI = PT Harmoni Digital Indonesia.

Rules:
- **Confidential internal systems** (SIMPEG, VoIP): show only the login screen, a "Internal · Confidential"
  badge, features and architecture. No links, no data.
- VoIP: name the client, but **no link** (it is only a login page).
- Play Store apps show **download counts only** (SIMPEL TKR 100K+, SIGANTENG 50K+), **not ratings**.
- Digital Promotion: one umbrella card, no brand names.
- **Student names in the LifeSchool screenshot are blurred** (likely minors).
- Projects without screenshots (Digital Promotion, POSJOY) use a styled placeholder thumbnail.
- Personal GitHub repos are **not** shown.

## Contact & files
- Contact form opens the visitor's email app (`mailto:`); no third-party form service.
- Shown: email, LinkedIn, GitHub, location "Bojonegoro, East Java". Phone number is **not** printed;
  a "Chat on WhatsApp" (`wa.me`) button is shown instead.
- **Download CV** is a dropdown: English / Bahasa Indonesia (`assets/cv/`).
- SEO: meta description, Open Graph image (`assets/img/og-image.png`), "MS" monogram favicon and logo.

## Cleanup
Removed the old terminal-theme files (`style.css`, `script.js`), unused icons and photo, and the
MinIO data folders (`assets/.minio.sys`, `assets/simpeg`) that should never have been public.

## To verify / open items
- Stacks for SIMPEL TKR, SIMPEG and VoIP were inferred from the CV; correct them in `js/data.js` if needed.
- Add 2–3 brand names to Digital Promotion if any may be named publicly.
- Add real testimonials when available.

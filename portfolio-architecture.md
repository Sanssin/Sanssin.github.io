# Portfolio Website — Architecture & Content Concept

> This document defines the tech stack and content structure for the portfolio website. It serves as the initial architecture reference for development (by AI agent or manual build). Detailed implementation — animation specifics, exact positioning, spacing, and component-level decisions — will be determined during the build process.

---

## 1. Overview

- **Owner:** Ihsan
- **Purpose:** Personal portfolio showcasing projects, academic papers/writing, certifications, and experience
- **Primary language:** English
- **Tone:** Professional + humorous. Technical credibility balanced with an honest, self-deprecating voice (e.g. "accidentally entered the nuclear field, stayed because it's fun").
- **Target audience:** Recruiters/hiring managers (internship/industry), academic peers, general visitors interested in nuclear instrumentation / embedded systems / web dev / ML work.

---

## 2. Tech Stack

| Layer | Choice | Notes |
|---|---|---|
| Framework | **Next.js** (React) | Static site generation preferred for speed + SEO. Use App Router. |
| Styling | **Tailwind CSS** | Utility-first, supports dark/light theming. |
| Animation | **Framer Motion** | Scroll-reveal, hover interactions, page transitions. Optional: GSAP for more complex/custom effects (e.g. canvas/particle backgrounds) if needed later. |
| PDF Display | **react-pdf** | Inline PDF preview for papers/documents, not just download links. |
| Image Handling | **next/image** | Built-in optimization for project photos/screenshots. |
| Image Gallery/Lightbox | **yet-another-react-lightbox** or **react-photo-view** | For clickable/zoomable project photos. |
| Deployment | **Vercel** | Auto-deploy from GitHub, free tier, native Next.js support. |
| Version Control | **GitHub** | Repo also doubles as a portfolio credibility signal. |

### Notes for the build process
- Keep components modular (Hero, About, Projects, Papers, Certifications, Experience, Skills, Contact) as separate files/sections.
- Prefer static content (JSON/MDX/config files) for project & paper data so content can be updated without touching layout code.
- Dark mode should be considered as a first-class design option, not an afterthought (fits the "minimal-technical" aesthetic direction).

---

## 3. Content Structure

### 3.1 Hero Section
- Headline: "Accidentally entered the nuclear field. Stayed because it turned out to be fun."
- Sub-headline: Brief intro — Electronics & Nuclear Instrumentation student at Poltek Nuklir (BRIN), tinkers with sensors/code/papers.
- CTA buttons: "View Projects", "Read My Papers", "Get in Touch"
- Interactive element: typewriter-style role cycling — "Instrumentation Enthusiast" → "Web Developer" → "Accidental Nuclear Person" → "ML Tinkerer"

### 3.2 About Section
- Narrative paragraph: origin story (entered the major somewhat by accident), current interests spanning nuclear instrumentation, web dev, and ML, framed around one theme — building things that don't work at first and eventually do.
- Quick facts (icon list):
  - D4 Electronics & Nuclear Instrumentation, Poltek Nuklir (BRIN) — 6th Semester, GPA 3.84
  - Focus: Nuclear Instrumentation, Embedded Systems, Web Dev, ML
  - Currently learning: Git, GitHub, Python, Bash
  - Incoming Intern at PTCS (AI-PSG Division), July 2026 – January 2027
  - Bilingual: Indonesian & English

### 3.3 Projects Section
Organized into 3 filterable categories:

**Embedded & IoT**
- Fire Early Warning System (Raspberry Pi, DHT22, MQ135, flame sensor, Telegram alerts)
- ADC Timing Debug on ADS1115 (rewritten with smbus2 for direct I2C access)
- PIR Motion Detection (migrated ESP32-S3 → Arduino Uno)

**Web Development**
- INITE — interactive nuclear science literacy website (flagship project, larger visual treatment)
- Radiation Dose Rate Simulation (React + Python)
- Laravel + Vite deployment to Railway (troubleshooting case study angle)

**Machine Learning**
- Reactor data prediction model (RMSE debugging story)
- Freelance ML training experience

**Per-project card fields:**
- Thumbnail/screenshot
- Short description
- Tech stack badges
- Links: GitHub repo, live demo (if applicable)
- One-line "what went wrong" — honest/humorous debugging note

### 3.4 Papers & Writing Section
Distinct from Projects — signals academic credibility separately.
- AIP Conference Proceedings paper — INITE evaluation using Wilcoxon Signed-Rank Test (abstract, inline PDF preview, DOI link if available)
- Reflective post — HTGR Follow-Up Training Course (BRIN-JAEA collaboration)
- Selected academic document (optional) — e.g. Radiation Protection & Safety Program report

**Per-entry fields:**
- Title
- 2–3 sentence summary (own voice)
- Category badge (Paper / Reflection / Report)
- "Read More" → inline PDF viewer

### 3.5 Certifications & Training
Presented as a timeline:
- HTGR Follow-Up Training Course — KSTE A. Baiquni, Yogyakarta (May 2026)
- IAEA Basic Training on Safeguards (January 2026)

### 3.6 Experience
- PT Control Systems Arena Para Nusa (PTCS) — AI-PSG Division, July 2026 – January 2027
- Freelance ML Training

### 3.7 Skills
Grouped, not flat:
- Instrumentation & Embedded: Raspberry Pi, Arduino, ESP32, sensor interfacing (I2C, ADC)
- Web: JavaScript, React, Laravel, PHP
- Data/ML: Python, ML fundamentals
- Tools: Git, GitHub, Bash *(marked as still learning — intentional honesty)*

### 3.8 Contact / Footer
- Closing line: "Need someone who can start up a reactor or fix a bug at 2 AM? I'm your guy."
- Links: Email, GitHub, LinkedIn

---

## 4. Design Direction (for reference during build)

- Overall aesthetic: minimal-technical, leaning dark-mode with accent color(s), optional monospace accents for a developer/IDE feel.
- INITE and the AIP paper are the two key credibility anchors — should receive more visual weight than other entries.
- Papers & Writing must remain a separate section from Projects, not merged in.
- Honesty/humor in project descriptions ("what went wrong") is a core voice trait — preserve it in copywriting, don't sanitize it into generic corporate tone.

---

## 5. Open Items (to be resolved during build)
- Final color palette / accent color
- Exact animation behaviors per section (scroll-reveal timing, hover states, transitions)
- Whether Papers section needs full BibTeX/citation support or stays simple
- Final repo name / domain name
- Asset collection (screenshots, PDFs, certificates) to be gathered before content population

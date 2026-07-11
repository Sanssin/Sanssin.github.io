# AI Agent Instructions for sanssin-dev Portfolio

## Project Context
This is the personal portfolio website for **Nur Ihsanudin**.
He is an Electronics & Nuclear Instrumentation student at Poltek Nuklir (BRIN), with interests spanning embedded systems, IoT, web development, and machine learning.

## Design Direction & Voice
- **Theme:** Dark mode, minimal-technical, IDE/developer aesthetic.
- **Typography:** Sans-serif for body, Monospace for code-like elements and badges.
- **Voice:** Professional but humorous. Don't sanitize the "what went wrong" debugging notes. Honest self-deprecation is a core trait.

## Tech Stack
- Next.js (App Router, TypeScript)
- Tailwind CSS (Styling)
- Framer Motion (Animations, Scroll reveals)
- react-pdf (Inline document viewing)

## Development Guidelines
1. **Modular Components:** Keep all sections (Hero, About, Projects, etc.) as separate components.
2. **Data Separation:** Store content (projects, papers, skills) in `data/portfolio.ts` or JSON to ensure the layout code remains untouched during content updates.
3. **Animations:** Ensure smooth scroll-reveal and micro-interactions.
4. **Important Projects to Highlight:**
   - **INITE**: The flagship web literacy project. Give it more visual weight.
   - **Kartini Reactor LSTM**: Machine learning project.
   - **PKM Simulator PLTN**: Embedded/IoT project involving Raspberry Pi.

Before making structural changes, always read this file and `portfolio-architecture.md` for context.

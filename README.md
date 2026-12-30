# MADDA Platform

MADDA is an Ethiopia-first digital learning and cultural platform intended to connect learners, educators, schools, languages and communities.

> Project status: planning and starter repository. Product claims, budgets, market sizes and performance targets in this repository are planning assumptions until validated.

## Vision
Make language learning, cultural knowledge and accessible education easier to discover and use through a trusted digital platform.

## Initial product direction
- **MADDA Learn:** structured language and learning experiences.
- **MADDA Language Intelligence:** vocabulary, dictionary, translation and language-support tools.
- **MADDA AI Tutor:** guided practice and explanations, introduced only after content and safety foundations are ready.
- **MADDA Library:** curated learning and cultural resources.
- **MADDA Education:** tools and resources for schools and educators.
- **MADDA Culture & Connect:** community, culture and participation experiences.

## MVP principles
1. Start with one clearly defined learner journey.
2. Validate content with qualified language and education reviewers.
3. Keep the first release lightweight, accessible and mobile-first.
4. Do not imply that demo authentication, saved progress or AI features are production services.
5. Collect the minimum personal data necessary and protect minors.

## Repository map
- `docs/` — strategy, requirements, architecture, roadmap, finance and governance.
- `website/` — static public-facing starter experience.
- `assets/` — reserved for approved brand and media assets.
- `.github/workflows/` — GitHub Pages deployment workflow.

## Local preview
Open `website/index.html` in a browser. For a local server, run `python -m http.server 8000` from the `website` directory and visit `http://localhost:8000`.

## Deployment
The included workflow publishes the `website/` directory to GitHub Pages when pushed to the `main` branch. In repository Settings → Pages, select GitHub Actions if GitHub does not select it automatically.

## Governance
See `docs/governance-and-safeguarding.md`. This repository is a project starting point, not a claim that MADDA is already a registered institution, accredited education provider or production-ready AI service.

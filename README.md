# MADDA Platform

MADDA is an Ethiopia-first digital learning and cultural platform concept connecting learners, educators, language communities and cultural knowledge.

> **Honest status:** this repository currently contains a public website preview and project planning documents. It is not yet a production learning platform. The website now includes a server-authentication API implementation under `api/`. Account registration and login require the Render API and PostgreSQL Blueprint to be deployed and configured. Email verification, password recovery, and production operational review remain outstanding.

## Product direction
- **MADDA Learn:** structured learning pathways, lessons and practice.
- **MADDA Language Intelligence:** reviewed vocabulary and language resources, with future language technology.
- **MADDA AI Tutor:** a later, safeguarded learning assistant.
- **MADDA Library:** curated educational and cultural resources.
- **MADDA Education:** future tools for educators and institutions.
- **MADDA Culture & Connect:** community stories, creativity and cultural knowledge.

## Repository structure
- `website/` — static responsive website.
- `docs/` — project brief, requirements, architecture, roadmap, finance, governance and risks.
- `scripts/` — repository validation helpers.
- `.github/workflows/` — automated source validation.

## Run locally
From the repository root:

```bash
cd website
python -m http.server 8000
```

Open `http://localhost:8000`. The website is plain HTML, CSS and JavaScript; no package installation or build step is required.

## Deployment
The public static website is hosted on Render and automatically redeploys from the `main` branch:

- Live site: https://madda-platform.onrender.com
- Render service dashboard: https://dashboard.render.com/static/srv-dcqdul9ksfps738sjdc0

The GitHub Actions workflow validates JavaScript syntax, expected site files and internal hash routes on every push. GitHub Pages is not the active host; its previous workflow failed because Pages had not been enabled in repository settings.

## Project documents
Start with:
1. `docs/project-overview.md`
2. `docs/product-requirements.md`
3. `docs/technical-architecture.md`
4. `docs/development-roadmap.md`
5. `docs/governance-and-safeguarding.md`

Financial figures and adoption targets in planning documents are hypotheses, not verified quotations, forecasts or commitments. See `docs/financial-plan.md` and `docs/risks-and-assumptions.md`.

## Governance
MADDA should not collect children's personal data, publish unreviewed language claims or launch open community features until the required privacy, safeguarding, moderation and editorial processes are in place.


## Authentication pilot
- API source: `api/server.js`
- Database: PostgreSQL users and hashed session tokens.
- Password hashing: bcrypt.
- Session transport: secure, HttpOnly, SameSite=None cookie.
- Login throttling and security headers are enabled.
- The public demo account is `learner@madda.demo`; its password is supplied as a Render secret during Blueprint approval and is not committed to source.
- New accounts are stored in PostgreSQL. Email verification and password reset require an email provider and are not yet enabled.
- Do not use sensitive or reused passwords during the pilot.

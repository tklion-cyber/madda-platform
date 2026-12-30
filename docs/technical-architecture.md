# Technical Architecture — Proposed

## Phase 1: static prototype
- HTML, CSS and JavaScript for the public prototype.
- GitHub Pages for static hosting.
- No secrets, private user records or sensitive child data in browser storage.
- Demo-only interactions clearly labelled.

## Phase 2: production application
Recommended logical components:
- Web client: accessible responsive frontend.
- API: authentication, authorization, course delivery and progress endpoints.
- Database: relational storage for users, courses, lessons, vocabulary, progress and consent records.
- Object storage/CDN: audio, images and downloadable learning materials.
- Admin console: reviewed content publishing and moderation.
- AI gateway: controlled access to model providers, prompt/version management, safety filters and usage limits.

## Initial data entities
- User, Role, GuardianConsent, School, Course, Lesson, Activity, Question, Attempt, Progress.
- VocabularyEntry, Language, Dialect, Example, AudioAsset, Source, Reviewer, Revision.
- FeedbackReport, ModerationCase, AuditEvent.

## Security requirements
- Server-side authorization for all protected operations.
- Password hashing via a mature authentication provider or proven library.
- TLS, secure session handling, rate limits and input validation.
- Secrets stored only in server-side environment variables/secret manager.
- Backups, restore tests, audit logs and incident response process.
- Data minimization, retention schedule and deletion/export process.

## AI controls
- Do not use AI output as authoritative language or cultural truth without review.
- Clearly label generated responses.
- Evaluate factuality, harmful content, dialect handling and age appropriateness.
- Provide reporting and human escalation.
- Keep provider credentials on the server, never in frontend JavaScript.

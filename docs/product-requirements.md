# Product Requirements — Initial MVP

## MVP objective
Test whether a learner can discover a course, complete a short lesson, practice vocabulary and understand their progress in a simple mobile-first experience.

## Core user journey
1. Visit the landing page.
2. Browse a learning pathway.
3. Open a lesson with a clear objective.
4. Read or listen to reviewed content (audio may be added in a later increment).
5. Complete a short practice activity.
6. Receive understandable feedback.
7. View next recommended learning step.

## Functional requirements
- Responsive public landing page and navigation.
- Course and lesson catalogue.
- Lesson detail and practice/quiz flow.
- Vocabulary lookup with reviewed entries.
- Clear progress indicator for authenticated users in a later backend phase.
- Accessible contact and feedback route.
- Admin content workflow in a later phase.

## Non-functional requirements
- Fast on modest mobile devices and slower connections.
- Semantic HTML, keyboard navigation and readable contrast.
- Graceful behavior when JavaScript is unavailable where practical.
- No secrets or private keys in client-side code.
- Analytics must be privacy-conscious and disclosed.

## Acceptance criteria
- All navigation links resolve to real pages or meaningful sections.
- Primary learning flow can be completed on mobile and desktop.
- Quiz feedback is clear and repeatable.
- Content has source/reviewer metadata before public release.
- Errors and empty states are understandable.
- No production authentication or AI capability is claimed unless connected and tested.

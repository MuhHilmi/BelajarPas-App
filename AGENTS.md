# BelajarPas – Kuis Gaya Belajar

Frontend-only website (HTML5, CSS3, Vanilla JavaScript). Indonesian language.
Product requirements are the source of truth: `PRD_BelajarPas_v1.0.md`.

## There is no build step

No `package.json`, no npm, no framework, no bundler. Do not run `npm install` or add dependencies.
The app is static files. Open `index.html` in a browser (PRD setup notes Live Server).

## File structure (per PRD §8.2)

```
index.html
css/style.css
js/script.js
assets/images/
assets/icons/
```

All app logic (state, quiz flow, validation, scoring, rendering) lives in `js/script.js`.
Styling lives in `css/style.css`. No CSS framework (no Tailwind, Bootstrap, etc.).

## Behavior an agent would miss without reading the PRD

- **Quiz:** exactly 8 questions, 3 choices each (A = Visual, B = Auditori, C = Kinestetik), one answer per question. Each answer adds 1 point to its category. Max score 8 per category.
- **Ties:** if two or three categories share the top score, show a combination result (e.g. "Visual–Auditori"), never pick randomly (PRD §FR-05, §Aturan Bisnis 7).
- **Identity form:** shown only after all 8 questions are answered. Name required; email required and must match a valid email format; show error messages for invalid input (PRD §FR-04).
- **Privacy / state:** data lives only in the current session. No `localStorage`, `sessionStorage`, cookies, database, or backend requests. Never send name/email anywhere. Reset state on "Ulangi Kuis" (PRD §8.3, §NFR-07).
- **Pages:** Landing → Quiz (8 questions, progress bar, prev/next nav) → Identity form → Result (name, category, score visualization, tips, "Ulangi Kuis" button).

## Conventions

- Keep code vanilla JS; match the existing structure and naming in `js/script.js`.
- UI copy is in Indonesian. New user-facing text should stay in Indonesian.
- Color tokens (PRD §7.2): Primary `#2563EB`, Primary Dark `#1D4ED8`, Secondary `#7C3AED`, Accent `#FBBF24`, Background `#F8FAFC`, Surface `#FFFFFF`, Text Primary `#1E293B`, Text Secondary `#64748B`, Border `#E2E8F0`. Font: Plus Jakarta Sans (Google Fonts).
- Result is a learning-style reflection, not a medical/academic diagnosis — keep any disclaimer consistent with PRD §1.3 note.

## Verification

No test suite or CI exists. Verify manually: open `index.html`, run the full flow (landing → 8 questions → identity form → result → ulangi), check invalid email/empty name show errors, and confirm no network requests are made.

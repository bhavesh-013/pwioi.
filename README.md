# PWIOI.club — UI/UX Revamp (Phase 1 & Phase 2 Prototype)

Modern, accessible institutional platform for **PW Institute of Innovation (PWIOI)** uniting **Bengaluru, Noida, Pune, and Lucknow**.

## Architecture & Tech Stack
- **Framework:** Next.js 15 App Router, TypeScript, Tailwind CSS v4, Lucide Icons
- **Fonts:** `Plus Jakarta Sans` (headings) + `Inter` (body) via `next/font/google`
- **Design Tokens:** `src/app/globals.css` defines 5 campus CSS variable themes (`all`, `bengaluru`, `noida`, `pune`, `lucknow`) verified against WCAG 2.2 AA (`>= 4.5:1`), including contrast-adjusted `--campus-primary-on-secondary` tokens for Bengaluru (`#63553F`) and Lucknow (`#8E402B`), plus Bengaluru's subtle paper texture (`.campus-paper-surface`).
- **Configuration:** `src/config/site.ts` centralizes the configurable showcase label (`SITE_CONFIG.showcaseLabel`, currently `"Our Rockstars"`), 4 campus definitions, normalization (`Bangalore` -> `bengaluru`), and provisional Phase 2 leaderboard scoring rules.
- **Data & Service Layer:** `src/data/mockData.ts` + `src/services/pwioiService.ts` isolate all data access from UI components so production REST/GraphQL endpoints can replace mock records cleanly.

## Implemented Routes
### Phase 1 (Public Platform)
- `/` — 11-section institutional homepage with authentic PWIOI campus photography, dual CTAs (`Explore Campuses`, `View Curriculum`), 4 equal campus cards, upcoming events, SOT/SOM academic overview, clubs snapshot, placement snapshot, and clean leadership/mentors grid (`Prev / Next + 1 / N` counter).
- `/campuses` & `/campuses/[slug]` — 4-campus overview and city-specific hubs (`bengaluru`, `noida`, `pune`, `lucknow`).
- `/academics` — Interactive curriculum explorer (`SOT` | `SOM`, Years `1–4`, Semesters `1–8` with **What / Why / Outcomes**, linked mentor LinkedIn profiles, and `"Curriculum in review"` states).
- `/events` & `/events/[slug]` — Upcoming/Past tabs, persistent campus + club filters, empty/error recovery UI, and detail pages.
- `/campus-life` & `/gallery` — Campus highlights, Bengaluru residential hostel scope, and keyboard-accessible lightbox (`Esc` / Arrow keys).
- `/clubs` & `/clubs/[slug]` — Mobile-safe club cards (zero overlapping controls), recent activities, achievements, and hosted events.
- `/rockstars` (with permanent redirect from `/showcase`) — Headline placement stats, CSV/printable Placement Reports Sheet (`Last Updated`), 4 subviews (`Students`, `Projects`, `Startups`, `Core Skillsets`), `Class of '27 / '28 / '29` cohort labels, privacy consent gating (`hasConsent`), and aggregate-only salary policy.
- `/holidays`, `/external_scholarship`, `/startup_grants`, and `/attendance` relocation notice (and `/students/soh` permanently redirected to `/academics`).

### Phase 2 (Interactive Frontend Prototypes)
- `/account` — Student Account with conditional **My Club / Club Uploads** tab unlocked only when the `Club President` tag is active (no separate president dashboard). Includes 4-step submission flow, `localStorage` auto-drafting, inline file/field validation, and submission history.
- `/dashboard/admin` — Campus-scoped Admin Review Queue (`Approve & Publish` atomic 5-surface fan-out to President Profile, `/events`, `/campus-life`, `/gallery`, and `/leaderboard`; `Request Revision` / `Reject` requiring `>= 10` char notes; `Feature on Homepage`).
- `/leaderboard` — Monthly / Semester / All-Time club rankings with expandable scoring breakdown.

## Documented Limitations & Production Requirements
1. **Mock Data & Non-Production Auth:** All student, mentor, curriculum, club, and placement datasets in `src/data/mockData.ts` are prototype/baseline records. Role switching on `/account` and `/dashboard/admin` is a frontend demonstration only; production deployment must enforce SSO, role claims (`Club President` tag, Campus Admin scope), and approval mutations server-side.
2. **File Uploads & Placement Reports:** Client-side image selection validates file type (`jpeg`/`png`/`webp`) and size (`<= 5 MB`, max `15` photos) in-browser and persists prototype submissions in `localStorage`. Production requires object storage/CDN upload endpoints and server-generated official PDF/CSV placement reports.
3. **Provisional Sign-Off Items:** Confirm final showcase label (`Our Rockstars` vs `Main Characters`) in `src/config/site.ts`, confirm `LEADERBOARD_SCORING_RULES`, and ingest official academic board syllabi for semesters currently marked `Curriculum in review`.

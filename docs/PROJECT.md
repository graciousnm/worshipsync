# WorshipSync — Project Overview

## 1. Document purpose

This document defines the product vision, intended users, project boundaries and development approach for WorshipSync. Read it alongside the root `AGENTS.md`.

This is a project-level specification, not an implementation task. Detailed requirements, designs and feature behaviour must be defined in their respective documents and approved by the project owner before implementation. Missing details must not be inferred from this overview.

## 2. Project identity

- Application name: WorshipSync
- Repository and project directory: `worshipsync`
- Application type: Progressive Web App (PWA)
- Primary audience: Small church worship teams and individual worship musicians
- Primary devices: Phones, iPads and other tablets
- Secondary devices: Desktop and laptop computers
- Hosting direction: Lightweight, self-hosted application

The name WorshipSync is the working project name. Final logo, tagline and branding details are not yet approved. Trademark and domain availability have not been verified.

## 3. Purpose

WorshipSync is a digital worship songbook and collaboration application that helps musicians organize chord charts, prepare setlists and access the songs they need during rehearsals and worship services.

The application should provide a shared song library for a worship team while allowing each musician to maintain a personal library, arrangements, notes and display preferences.

WorshipSync takes inspiration from the practical songbook and performance experience of OnSong. This reference does not authorize copying its branding, proprietary assets, interface or undocumented features.

The initial goal is to meet the needs of a small church worship team. The application should serve musicians without becoming a distraction during worship.

## 4. Problems the application addresses

- Song charts and arrangements can be scattered across individual devices and files.
- Musicians need an easy way to access the same prepared setlist and shared charts.
- Different musicians may need different chord displays, keys, capo settings or personal notes.
- Repeated service names can make it difficult to locate the correct setlist.
- Internet access may be unreliable during a service.
- Musicians need to read ahead and navigate charts without depending on another person to advance each section.

These are product motivations, not claims about every church or authorization to add unrelated solutions.

## 5. Intended users

### Individual musicians

Users who want a personal songbook, personal setlists, arrangements and performance preferences without needing to belong to a team.

### Worship team members

Musicians and singers who access a shared library and prepared setlists, make personal notes and optionally follow a live worship session.

### Team administrators and moderators

Authorized members who manage shared content, setlists and team operations according to configurable permissions.

The planned team roles are Admin, Moderator and Member. Roles are scoped to a team. Detailed permission defaults and rules belong in `docs/PERMISSIONS.md`.

## 6. Product scope

The following capabilities define the agreed product direction. Their inclusion does not authorize immediate implementation or settle unresolved behaviour.

| Area | Intended capability |
| --- | --- |
| Workspaces | Personal songbooks and persistent shared teams; create or join a team, use the app solo and switch between workspaces. |
| Team access | Configurable Admin, Moderator and Member roles; joining through team invite codes. |
| Song library | Centralized charts, search, organization and song selection. |
| Imports | ChordPro, plain TXT and USR chart imports, subject to format validation. |
| Song editing | Visual chord and lyric editing and source editing; preserve original imported content. |
| Arrangements | Multiple versions of a song for different performance needs. |
| Song copying | Copy individual songs, selected songs or entire libraries between authorized workspaces, subject to licensing. Copies remain independent of their source. |
| Chart viewer | Readable continuous chord charts, transposition, capo settings and Nashville number display. |
| Setlists | Ordered songs, service dates, searchable names and dates, sorting and easy access to recently created setlists. |
| Live mode | Start or follow a team worship session, with optional synchronization of song changes. |
| Annotations | Sticky notes, personal notes, shared annotations where authorized and freehand drawing, including Apple Pencil support subject to device testing. |
| Offline access | Access downloaded songs and setlists and perform supported local chart operations without internet. |
| Settings | Account, workspace, team and personal display preferences within approved scope. |

Detailed requirements belong in `docs/REQUIREMENTS.md` and `docs/features/`. Do not add capabilities merely because another songbook application offers them.

## 7. Core product principles

### Simplicity

Use the simplest design and architecture that meet approved requirements. Avoid unnecessary dashboards, controls, infrastructure and workflows. Design for the needs of a small worship team rather than assuming enterprise requirements.

### Mobile and tablet first

Prioritize touch-friendly layouts and readable charts on phones and iPads. Desktop support remains important, particularly for song preparation and editing, but must not compromise the mobile experience.

### Performance first

During worship, the chart should be the focus. Musicians must be able to view the full chart, scroll independently and read ahead. Live synchronization must not force musicians to wait for a leader to advance individual sections.

### Optional collaboration

A musician can use WorshipSync independently or as part of a team. Following a live session is optional. Shared functionality must not prevent individual use of downloaded charts.

### Personal and shared content remain distinct

Personal and team workspaces have separate content boundaries. Personal notes and preferences remain private unless an explicitly approved sharing action applies. Copying a song must not silently modify its source. Team operations must respect the applicable permissions and licensing terms.

### Reliability during worship

Downloaded charts and setlists must remain usable when the server is unreachable, within the supported offline capabilities. Loss of connectivity must not prevent a musician from reading an already available chart. Browser storage, screen wake behaviour, touch gestures and drawing support require testing on actual target devices.

### Consistent visual identity

The agreed direction is a dark interface with blue chords and light lyrics. The main navigation consists of Songs, Setlists, Live and Settings. Exact colours, typography, spacing, layouts and components belong in `docs/DESIGN_SYSTEM.md` and `docs/SCREENS.md` and require owner approval.

## 8. Development approach

### Phase 1 — Frontend design and interaction (current phase)

Build and refine the approved user interface before integrating the backend.

The focus is on screens, responsive layouts, navigation, reusable components, chart presentation, approved client-side interactions and realistic mock workflows. Use typed mock data and mock services separated from UI components. Simulated accounts, permissions, live sessions and offline states must be clearly identified as simulations in development reports.

Review features individually with the project owner. A working frontend or successful build does not mean the design is approved.

Do not implement production authentication, server APIs, SQLite persistence, real multi-device synchronization or production offline synchronization during this phase. Do not invent final database schemas or API contracts to support mock screens.

### Phase 2 — Backend integration

Begin only after explicit authorization from the project owner.

Connect the approved frontend to real authentication, authorization, database storage, APIs, offline storage and synchronization, and live session services. Follow the approved backend specifications and preserve approved frontend behaviour and appearance unless changes are authorized.

The exact implementation sequence and acceptance criteria will be defined in `docs/TASKS.md` and the relevant feature documents.

## 9. Technical direction

WorshipSync is intended to use one PWA codebase, one Node.js application server and one main SQLite database. The agreed frontend direction is Vue 3, TypeScript, Vite and Tailwind CSS. The planned backend uses Express, better-sqlite3 and Socket.IO. Browser offline storage uses IndexedDB with Dexie.js.

The complete approved stack and dependency rules are governed by `AGENTS.md` and `docs/TECH_STACK.md` when finalized. This overview does not authorize installing dependencies or beginning backend work.

Prefer a lightweight monolithic application. Native mobile packaging, Capacitor, separate database servers and additional infrastructure are not part of the current plan.

## 10. Project boundaries

The following are outside the current approved scope:

- Native iOS and Android applications, Capacitor packaging and App Store distribution.
- Enterprise infrastructure, microservices and unnecessary external services.
- Complex live control systems that force musicians to follow section-by-section commands.
- A separate calendar or church scheduling system beyond approved setlist date features.
- Automatic integrations with external song providers or scraping copyrighted song libraries.
- Any unapproved church management, commercial, billing or social features.

Future expansion may be discussed but must not be implemented without explicit approval. The possibility of serving other churches later is not a requirement to build a commercial multi-tenant platform beyond the approved workspace model.

## 11. Content rights, privacy and safety

WorshipSync must not assume that access to a song chart permits storing, editing, exporting or sharing it. Import and copying features must respect applicable rights and licensing. Actual SongSelect export formats and permitted uses must be verified before relying on them. Use original or verified public-domain material for development fixtures.

Personal notes, preferences and workspace content must be handled according to approved privacy and permission rules. Mock permissions are not production security. Imported content is untrusted data and must not be executed.

## 12. Success criteria

The project should ultimately allow a small worship team to prepare and locate its songs and setlists, use readable charts during worship, personalize the viewing experience, and optionally synchronize song changes without disrupting independent use.

The frontend phase is successful when the project owner approves the required screens, visual design and interactions against their detailed specifications. The backend phase is successful when approved workflows operate with real data and pass their defined functional, security, offline and device tests.

No numeric performance targets, device compatibility guarantees or production readiness claims are established by this document. These require separate acceptance criteria and verification.

## 13. Open decisions and validation needs

- Final logo, tagline and exact design tokens.
- Detailed screen layouts, interactions and permission defaults.
- Duplicate handling and exact setlist naming, date and sorting rules.
- Personal workspace Live mode behaviour.
- Exact import format compatibility, especially TXT and USR, and content licensing.
- Offline download, persistence and synchronization rules.
- Apple Pencil, annotation anchoring and browser/device limitations.
- Final hosting configuration, backups and production security requirements.

These items are not implementation instructions. Ask the project owner to resolve them when relevant; do not select defaults that change user-visible behaviour without approval.

## 14. Ownership and change control

The project owner has final authority over product scope, design, feature behaviour and architecture. Follow `AGENTS.md` for clarification, approval, task execution and reporting rules.

Keep the project focused on its purpose. If an improvement is proposed, explain why it is needed and wait for approval before implementing it. Do not treat this overview as permission to build unspecified features.

## Approved account access
Clerk email OTP only, integrated in Phase 2. No passwords, social login, separate OTP service or Clerk Organizations. WorshipSync retains local team membership and permissions. Phase 1 uses mock authentication.

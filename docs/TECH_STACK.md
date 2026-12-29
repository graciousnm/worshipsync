# TECH_STACK.md — WorshipSync

**Status:** Draft for project owner approval  
**Active phase:** Phase 1 — Frontend design and interaction

## 1. Purpose and authority

This document defines the agreed technology stack and its implementation boundaries. Read it alongside `AGENTS.md`, `PROJECT.md` and `REQUIREMENTS.md`. It does not authorize work outside an assigned task. Ask the owner if documents conflict or a technical decision remains unresolved.

## 2. Architecture

WorshipSync is a mobile-first, self-hosted progressive web application (PWA). Use a lightweight monolithic architecture: one frontend codebase, one Node.js application server and one main SQLite database in the completed application. Phones and iPads are the primary targets; desktop browsers are supported.

Phase 1 runs independently using Vite and typed mock services. Phase 2 connects the approved frontend to the real backend. The intended production arrangement is for Express to serve the compiled frontend and API, with Socket.IO attached to the same HTTP server. No separate database server or real-time service is required.

## 3. Approved technology direction

| Area | Technology | Phase / restriction |
| --- | --- | --- |
| Runtime and tooling | Node.js LTS | Phase 1 tooling; Phase 2 server |
| Frontend | Vue 3 | Phase 1 |
| Language | TypeScript | Both phases |
| Build tooling | Vite | Phase 1 |
| Styling | Tailwind CSS | Phase 1 |
| State management | Pinia | Phase 1, when needed |
| Icons | Lucide (Vue integration) | Phase 1 |
| Chord processing | ChordSheetJS and approved custom functions | Phase 1, feature-specific |
| Drawing | Browser Canvas API | Phase 1, feature-specific |
| PWA support | vite-plugin-pwa | Phase 1 only if explicitly assigned; production configuration later |
| Backend | Express | Phase 2 only |
| Authentication | Clerk (email OTP only; Vue and Express SDKs) | Phase 2 only |
| Main database | SQLite via better-sqlite3 | Phase 2 only |
| Live synchronization | Socket.IO | Phase 2 only |
| Device data storage | IndexedDB via Dexie.js | Phase 2 integration; Phase 1 simulated unless explicitly authorized |
| Deployment | Docker and Coolify | Phase 2 only |

This table is an approved direction, not a package installation checklist. Exact package versions, package manager, routing library and testing tools are not yet finalized. Ask before introducing an unapproved dependency, including a router or test framework.

## 4. Phase 1 — Frontend only

- Build responsive Vue components and screens using TypeScript and Tailwind CSS.
- Follow the approved design system, screen specifications and feature acceptance criteria.
- Use Pinia for shared state when needed; prefer local component state for local interactions.
- Use typed fixtures and mock services for users, workspaces, permissions, songs, setlists and live sessions.
- Simulate only the states and interactions specified by the owner. Do not invent screens, data fields or business rules.
- Keep data access separate from UI components. Mock services should be replaceable without redesigning screens.
- Do not define final API endpoints, database schemas or synchronization protocols during this phase.
- Client-side chart processing and drawing may be implemented when specifically assigned; these do not authorize backend work.
- Do not implement Express, SQLite persistence, real authentication, real sockets, production offline synchronization or deployment infrastructure.
- A local Vite development server is frontend tooling, not a production backend.

## 5. Frontend implementation constraints

Use Vue 3 single-file components and TypeScript. Prefer straightforward components and composables over custom framework abstractions. Use Tailwind and approved design tokens; do not add a component library or competing CSS framework without permission. Use Lucide for approved interface icons. Do not introduce additional icon sets, fonts, animation packages or visual assets without approval.

Do not choose new routes, navigation patterns, layouts or interaction defaults solely because a library provides them. Detailed frontend structure and routing will be governed by `FRONTEND.md` and the approved screen specifications.

## 6. Mock service boundary

UI components should consume typed data and feature-specific service interfaces rather than directly accessing fixture collections. Keep fixtures separate from mock service logic. Model loading, empty, error and permission states only as specified. Do not add artificial delays, persistent mock accounts or simulated failures unless required by the approved task.

Mock interfaces are frontend contracts for the current prototype, not final server API contracts. Clearly label simulated authentication, permissions, offline states and live sessions in implementation reports. Never store real credentials in fixtures or claim that frontend role checks enforce security.

## 7. Chord processing and annotations

Keep parsing, transposition and other music-processing functions independent of Vue components and server infrastructure. Evaluate ChordSheetJS against approved sample charts before relying on it for a format. Do not assume that ChordPro, TXT and USR exports share the same syntax or that every format is supported by the library. Preserve original imported content as required by the feature specification. Use original or verified public-domain fixtures.

Implement freehand drawing using browser Canvas and pointer input when assigned. Apple Pencil behaviour, palm rejection, annotation anchoring and chart reflow require device testing and approved specifications. Do not claim native-quality support or add native plugins.

## 8. Phase 2 — Backend direction (not active)

Begin only after explicit owner approval. Use Node.js LTS and Express with SQLite accessed through better-sqlite3. Prefer parameterized SQL and simple SQL migrations over introducing an ORM. Enable foreign keys and evaluate WAL configuration as part of the database specification. Keep transactions short and database files on persistent local storage. Define tested backup and restore procedures before production use.

Use Clerk for passwordless email OTP and session management. Verify Clerk identity on the server, map stable Clerk user IDs to local users, and enforce local workspace membership and permissions on APIs and Socket.IO. Clerk handles OTP delivery; no separate email service, passwords or Clerk Organizations. Candidate SDKs are @clerk/vue and @clerk/express; verify compatibility and exact versions in Phase 2. Session configuration, validation, API contracts and schema remain deferred.

Use Socket.IO for optional live song-change synchronization on the same server. Authorize session membership and leader actions on the server. Keep independent chart navigation available. Event contracts and reconnection behaviour must be approved before implementation.

## 9. Offline and PWA direction

The service worker will cache the application shell; IndexedDB with Dexie.js will store approved offline song and setlist data and applicable local notes. These are separate responsibilities. Offline reading and local transposition must not depend on a reachable server. Live synchronization requires a reachable server and must not block chart use.

Do not assume browser storage is permanent. Test installation, cache updates, storage behaviour and recovery on actual target devices. Production cache policies, download rules, account isolation, pending changes and conflict handling belong in `OFFLINE_SYNC.md`. Shared offline editing is not authorized by this document. Service workers require a secure context in production; use HTTPS.

## 10. Deployment direction (Phase 2)

Use a single application deployment with Docker and Coolify. Keep SQLite data outside the disposable container filesystem in a persistent volume. Use HTTPS and an approved backup strategy. Do not provision infrastructure during Phase 1. Exact hosting, resource limits, reverse proxy, secrets and deployment configuration remain subject to approval. Do not claim capacity or reliability without testing.

## 11. Dependency and version policy

- Install only approved packages needed for the assigned task.
- Ask before adding or replacing any unapproved runtime or development dependency.
- Select compatible, maintained versions after checking official documentation; present the proposed versions and package manager for approval before initial setup.
- Commit the chosen lockfile and avoid mixing package managers.
- Do not perform unrelated upgrades, broad dependency updates or framework migrations.
- Report incompatibilities, security concerns and abandoned dependencies; propose a solution and wait for approval when it changes the agreed stack.
- Do not fabricate package names, APIs or compatibility claims.

## 12. Explicitly excluded technologies

Do not introduce React, Next.js, Nuxt, Ionic, Capacitor, React Native, Flutter, native iOS/Android packaging, PostgreSQL, MySQL, Supabase, Firebase, Redis, Kubernetes, microservices, GraphQL, an ORM, external authentication services other than approved Clerk, or paid APIs without explicit approval. Do not introduce separate frontend hosting, a separate real-time server or additional infrastructure merely for anticipated future growth.

## 13. Open technical decisions

The following are not implementation instructions:

- Exact Node.js and package versions, package manager and lockfile choice.
- Routing and testing libraries, linting and formatting configuration.
- Detailed frontend folder structure and mock service contracts.
- Actual import samples, parser compatibility and content licensing.
- Device-specific PWA and drawing limitations.
- Production authentication, database schema, API contracts and offline synchronization.
- Hosting configuration, backups and measurable performance targets.

Resolve only the decisions necessary for the current task with the owner. Do not silently select defaults that change architecture, scope or user-visible behaviour.

## 14. Acceptance and change control

A frontend task is compliant when it uses only authorized technologies, respects phase boundaries, keeps mock data separate from UI, passes assigned checks and reports limitations accurately. A successful build is not evidence of production functionality or owner design approval.

Follow `AGENTS.md` for clarification, task execution and reporting. Record approved stack changes in this document and `DECISIONS.md` when available. Do not start backend integration or another feature automatically.

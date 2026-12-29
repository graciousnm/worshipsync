# FRONTEND.md — WorshipSync

## Scope
Phase 1 builds and refines the frontend with typed mock data and simulated interactions. Do not start backend integration until the owner approves the frontend and authorizes Phase 2. Follow AGENTS.md, PROJECT.md, REQUIREMENTS.md, TECH_STACK.md and design documents.

## Architecture
Vue 3, Vite, TypeScript, Tailwind, Pinia as needed and Lucide. Use reusable components and a typed mock service boundary. Keep feature state separate from presentation and keep domain types independent of network implementation. Proposed folders: src/components, src/features, src/views, src/stores, src/services, src/types, src/styles, src/mocks. Exact internal organization may be adjusted without changing scope. Router, package manager, testing tooling and dependency versions require confirmation if not already approved. Do not install backend dependencies in Phase 1.

## Navigation and layouts
Main destinations: Songs, Setlists, Live, Settings. Use the four-item bottom navigation on phones, iPads in portrait, iPads in landscape and desktop for the approved Songs screen; do not introduce a tablet sidebar. Workspace selector provides team/personal context. Full-screen chart performance hides main navigation. Use compact rows, search, empty states and functional controls. Do not create a dashboard. Screen-specific behaviour belongs in feature documents.

## Mock service boundary
Simulate workspaces, roles, songs, arrangements, setlists, notes, display preferences and live sessions using typed fixtures. No real authentication, database, socket server or external song service. Simulate loading, empty, error and offline states where relevant. Keep team and personal records separate. Do not represent mock permissions as real security.

## Live behaviour
Leader and musicians share one chart viewer. Authorized leader changes current song and concert key. Following musicians receive both changes in simulated session state. Each device retains its own scroll position, capo, font size, line spacing and private annotations. Independent mode does not receive forced navigation or key changes; resuming follow loads current session song and key. Keep chart readable when disconnected; clearly indicate synchronization unavailable. Actual reconnection/network behaviour is Phase 2.

The live key is session state, not a direct mutation of the library. Temporary transposition is the proposed default; saving a live key back to a setlist is not authorized by this document. Verify correct chord spelling, capo offsets and Nashville display in the actual renderer; the wireframes are illustrative.

## Initial implementation task
Build only the app shell, shared theme tokens, reusable basic controls, main navigation, workspace selector and mock song library. Review the rendered phone and tablet layouts with the owner before moving to another screen. Do not implement all features in a single coding task merely because documentation is written in bulk.

## Acceptance and review
- Approved monochrome styling, off-white primary buttons, no blue app accent.
- Responsive phone and tablet layout without overflow; keyboard and touch usability.
- Mock data clearly separated from UI; no backend integration.
- No unrelated dependencies or features.
- Report changed files, checks performed, unresolved issues and screenshots only if useful.

Later feature tasks must specify required reading, scope, constraints, acceptance checks and unresolved decisions. Stop and ask when a decision changes approved behaviour. Do not begin the next task automatically.

## Authentication mock
Implement email entry and OTP verification only when assigned. Simulate new/returning users, invalid/expired codes, resend and session expiry. No passwords, social login, real Clerk SDK or email delivery in Phase 1. See features/AUTHENTICATION.md.

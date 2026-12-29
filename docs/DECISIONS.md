# DECISIONS.md — WorshipSync

## Decision register
Approved direction is binding until the owner changes it. Proposed defaults are for review, not permanent policy. See REQUIREMENTS.md for detailed requirements and pending question IDs. This register summarizes decisions; it does not silently override other documents.

| ID | Status | Decision |
|---|---|---|
| D01 | Approved | Working name WorshipSync; internal church songbook PWA, phone/iPad first. |
| D02 | Approved | Frontend with mocks first; backend only after explicit approval. |
| D03 | Approved | Vue 3, Vite, TypeScript, Tailwind, Pinia, Lucide; later Node/Express, SQLite, Socket.IO, Dexie, PWA tooling, Docker/Coolify. See TECH_STACK.md for exact boundaries. |
| D04 | Approved | Songs, Setlists, Live, Settings; no dashboard. |
| D05 | Approved | Permanent team workspaces and personal workspace; team-scoped Admin/Moderator/Member roles. |
| D06 | Approved | Shared song library, imports, editable charts, arrangements, setlists and independent personal copies. |
| D07 | Approved | Dark black chart and app background; neutral white primary buttons; cyan chords and orange section headings. Blue is not the app accent. |
| D08 | Approved | Compact monospaced charts, adjustable font size and line spacing. |
| D09 | Approved | Markdown wireframes and design tokens as primary references; screenshots optional. |
| D10 | Approved | Leader and musicians use the same chart viewer; leader has additional shared controls. No separate leader dashboard. |
| D11 | Approved | Leader can change song and concert key for following musicians. Independent scrolling is default; personal capo, notes and display settings remain private. |
| D12 | Approved | Full continuous chart, vertical scroll, horizontal song swipe; main navigation hidden during performance. |
| D13 | Proposed | Exact hex tokens, Inter/JetBrains Mono, font sizes and component dimensions in DESIGN_SYSTEM.md. |
| D14 | Proposed | Default permission matrix in PERMISSIONS.md; exact ownership and leader override rules pending. |
| D15 | Proposed | Live key changes are temporary; saving back to a setlist requires separate approval. |
| D16 | Proposed | Compact live toolbar and previous/next footer; review in rendered UI. |
| D17 | Proposed | ChordSheetJS plus custom processing, structured chart data and original source retention; verify representative formats. |
| D18 | Proposed | Candidate third-party design skills; verify compatibility and obtain approval before installation. |

| D19 | Approved | Clerk email OTP only; no passwords, social login, separate email service or Clerk Organizations. Local team permissions; mock first, integrate in Phase 2. |

## Open decisions
REQUIREMENTS.md Q-01–Q-16 remain the authoritative question register. D07–D09 resolve the broad visual direction in Q-01, not the exact tokens or logo. D10–D12 resolve shared key control and default scrolling, not all Q-11 session rules. Other unresolved items include authentication session/offline policy and profile details, invitations, permissions, import formats/licensing, editor save rules, copy duplicates, chord spelling, service dates, annotation anchoring, offline conflicts, export and exact accessibility/gesture behaviour. Ask only when relevant to the assigned task.

## Change control
Record the date, decision ID, owner-approved change, affected requirements/specifications and reason. Update affected documents together. Never turn a suggestion into an approved feature without confirmation. If documents conflict, report the conflict and ask before implementing affected behaviour.

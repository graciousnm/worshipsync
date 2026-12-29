# TASKS.md — WorshipSync

## Workflow
Documentation may be prepared in bulk; implementation may not. Read root AGENTS.md and relevant docs before starting. Work on one explicitly authorized task, review with the owner, then wait for the next instruction. Pending items are not approval to implement. No implementation status is assumed from the existence of documentation.

## Phase 1 — Frontend
All tasks below are planned, not started or approved for execution by this file alone.

| ID | Task | Acceptance gate |
|---|---|---|
| F01 | App shell, theme, reusable basic controls, navigation, workspace selector, mock library | Owner approves rendered phone/tablet shell and library. |
| F02 | Mock onboarding and workspace management | Approved create/join/solo flows and role states. |
| F03 | Song library details and import UI | Approved search, actions, preview and errors. |
| F04 | Song viewer and display settings | Approved compact chart, alignment, capo and transposition controls. |
| F05 | Song editor and arrangements | Approved visual/raw editing and arrangement selection. |
| F06 | Song copying | Approved selection, rights and duplicate handling. |
| F07 | Setlists | Approved list, detail, create/edit, reorder and archive flows. |
| F08 | Live landing and performance | Approved leader/follower viewer, mock song/key synchronization. |
| F09 | Annotations | Approved personal/shared notes and drawing interactions. |
| F10 | Settings and remaining mock states | Approved preferences and team settings. |
| F11 | Frontend regression and review | Owner approves Phase 1; backend remains blocked until explicit authorization. |

Order after F01 is proposed and may be revised by the owner. Read feature specifications before their respective tasks. Do not invent missing behaviour to satisfy a task.

## First coding task — F01
Required reading: AGENTS.md, PROJECT.md, REQUIREMENTS.md, TECH_STACK.md, DESIGN_SYSTEM.md, DESIGN_REFERENCES.md, AGENT_SKILLS.md, FRONTEND.md, SCREENS.md, MOCK_DATA.md and TESTING.md.

Build only the app shell, shared theme, basic reusable controls, Songs/Setlists/Live/Settings navigation, workspace selector and mock song library. Other destinations may be minimal placeholders for navigation review. Use approved Vue/Vite/TypeScript/Tailwind direction. Ask about unresolved setup tooling if necessary. No real authentication, backend, socket server, database or external chart service. Do not implement remaining feature screens yet.

Acceptance: black background, white primary buttons, compact list rows, accessible controls, responsive layout, typed mock boundary and no unrelated dependencies. Run available checks and inspect rendered UI. Present results for owner review; stop.

## Phase 2 — blocked
After explicit approval, prepare BACKEND.md, DATABASE.md, API.md and OFFLINE_SYNC.md before implementation. Proposed sequence: server/persistence foundation; authentication/workspace permissions; library and editing APIs; setlists; live synchronization; offline storage/reconnection; deployment and backup verification. Use the approved stack and resolve technical questions before implementing affected areas. Do not begin Phase 2 from this task list.

## Task prompt template
```text
Task ID and goal:
Required reading:
Approved scope:
Out of scope:
Dependencies and unresolved questions:
Acceptance checks:
Completion report: changed files, checks/results, decisions, blockers.
Stop after this task and wait for review.
```

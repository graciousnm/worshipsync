# CHANGELOG.md — WorshipSync

This log records documentation and implementation changes separately. Documentation entries do not imply working software. Dates below are omitted for earlier discussion milestones because exact approval dates were not recorded here.

## Documentation — initial planning
- Defined working name, internal church PWA scope, permanent teams and personal workspace.
- Established frontend-first workflow and technology direction in AGENTS.md, PROJECT.md, REQUIREMENTS.md and TECH_STACK.md.

## Documentation — Batch 1
- Added DESIGN_REFERENCES.md, DESIGN_SYSTEM.md, AGENT_SKILLS.md and FRONTEND.md.
- Adopted Markdown wireframes, white primary buttons, black chart background, compact chart typography and semantic chart colours.
- Documented shared live song/key control, personal display settings and frontend-only mock boundary.

## Documentation — Batch 2
- Added SCREENS.md, USER_FLOWS.md, PERMISSIONS.md and MOCK_DATA.md.
- Documented navigation, mock workflows, proposed permission defaults and fictional fixtures.

## Documentation — Batch 3
- Added TESTING.md, TASKS.md, DECISIONS.md and CHANGELOG.md.
- Defined acceptance checks, implementation gates, decision status and change control.
- Packaged files at ZIP root for direct extraction into existing docs/ directory.

## Documentation — authentication revision
- Approved Clerk email OTP only; removed conflicting authentication restrictions and pending sign-in method references.
- Updated authentication feature, stack, requirements, decisions, agent rules, screens, flows, frontend, project, tests, mock data and permissions.
- No SDK installation or implementation; session/offline policy and profile details remain pending.

## Implementation
- Screen 01 Songs: implemented the approved mock song library screen with workspace switching, search, sorting, selection mode, permission-aware add actions and persistent four-item bottom navigation across target viewport classes.
- Added typed mock song-library services and deterministic service tests. No backend, Clerk, import, editor, viewer, copying, setlist, live or settings workflows were added.
- Authentication email entry: added the centered Phase 1 mock email sign-in screen, reusable blue waveform SVG branding and deterministic email validation service. OTP verification remains a separate review-gated task.
- Authentication OTP: refined the shared auth sizing and spacing, added the six-digit mock verification screen, paste/focus handling, resend/change-email actions and mock session routing to Songs.
- Authentication final refinements: added OTP autofill-safe input handling, incomplete-code verification gating, 30-second mock resend countdown, active-field styling and improved action contrast. Verified auth layouts at phone, iPad portrait, iPad landscape and desktop preview sizes.
- Branding: standardized the official waveform logo, favicon and manifest icon to solid #60A5FA.
- Profile setup: added the Phase 1 full-name profile screen and mock profile service. OTP now routes new mock users to profile setup; workspace onboarding remains a documented placeholder for the next approved screen task.

## Future entry template
```text
Date:
Task ID:
Type: documentation / frontend / backend / fix
Changes:
Affected files:
Checks and results:
Owner approval / pending decisions:
Known limitations:
```

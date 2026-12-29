# USER_FLOWS.md — WorshipSync

These flows describe user intent and state changes. Phase 1 uses mock services; no real account, file upload server, database or socket connection. Exact unresolved steps require owner approval.

## Onboarding and workspace switching (WSP)

1. User enters email and verifies Clerk OTP (mock in Phase 1). New users complete profile and choose Create Team, Join Team or Solo; returning users open an authorized workspace.
2. Create Team: enter team name; mock creation assigns creator Admin and provides invite information. Join Team: enter invite code; valid code adds membership with proposed Member default. Solo: open personal workspace.
3. Open Songs in selected workspace. Profile fields, account recovery/email change and session policy remain pending.
4. Switch via workspace selector; load destination songs, setlists and role. Never silently merge workspace content. Private preferences remain associated with the user. Invalid invite leaves user in the join flow with a clear error.

## Songs and imports (LIB, IMP)

Open Songs → search → select song → view chart. Authorized user selects Import → chooses supported file → previews parsed chart and validation → confirms → song appears in current workspace. Preserve original source. Unsupported or malformed input must not silently produce a broken chart. Actual TXT/USR variants, duplicate rules and licensing remain pending. Mock fixtures do not prove parser compatibility.

## Editing and arrangements (EDT, ARR)

Open song → authorized edit action → choose visual or raw editor → make changes → preview → save under approved save rules. Existing chart stays unchanged until successful save. Preserve structured chord anchors. Select or edit an arrangement without silently changing other arrangements. Exact revision history, round-trip and unsaved-change behavior need feature-level approval.

## Copying (CPY)

Select one, several or all eligible team songs → choose personal workspace → review selection → confirm → create independent copies. Source remains unchanged. Personal-to-team and team-to-team copying requires source rights and destination permissions. Duplicate policy and inclusion of arrangements/notes are pending; private notes must never leak. Setlist copying requires associated-song mapping rules before implementation.

## Setlists (SET)

Open Setlists → create → enter name and service date → choose songs → arrange order → select intended arrangements and performance keys → save. Open saved setlist to view ordered songs. Search by name/date; recently created first by default, optional service-date sort. Duplicate creates a new record, not a mutation of source. Archive preserves history. Identical name/date handling, optional time and timezone are pending.

## Live session (LIV)

1. Authorized leader opens Live and selects a prepared team setlist.
2. Start session; active session becomes discoverable to existing team members.
3. Musician opens Live and joins/follows without a new invite code. Default follow behavior applies to song changes and concert key.
4. Leader navigates to another song; following devices open it. Leader changes key; following charts update while retaining personal capo, notation and display settings. Key changes do not force vertical scrolling.
5. Musician may scroll independently or stop following to navigate independently. Resume following loads the current session song and key.
6. Leader ends session; active status clears. Setlist and library are retained.

Temporary live transposition is the proposed default. Do not implement saving live changes back to a setlist until approved. Session transfer, simultaneous sessions, optional scroll following and exact reconnect policy remain pending. In Phase 1 simulate shared state with two viewer contexts; do not claim multi-device synchronization.

## Notes and settings (ANN, CFG)

Open chart → personal annotation tools → add note or drawing → retain in personal context. Shared annotation editing requires authorization and explicit shared scope. Change personal capo, notation, font size or spacing without modifying the shared chart or another user's preferences. Annotation anchoring and Apple Pencil behavior require device testing.

## Offline (OFF)

Previously available cached chart → lose connection → indicate offline/sync unavailable → continue reading and local transposition. Do not pretend live changes are being received. Shared editing is online-only initially. Phase 1 simulates offline state; actual caching, pending note writes and reconnect handling belong to Phase 2 and approved offline rules.

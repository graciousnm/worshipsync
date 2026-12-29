# TESTING.md — WorshipSync

## Purpose and phase boundaries
Use REQUIREMENTS.md as the product acceptance baseline and the relevant feature specification for detailed checks. Phase 1 tests mock behaviour and rendered UI; it does not establish real security, network synchronization or offline reliability. Phase 2 requires separate authorization and integration tests.

## Every task
- Run the configured type check, lint, build and relevant tests. Do not invent commands or claim checks passed without running them.
- Inspect the actual rendered UI, including keyboard and touch interactions, loading, empty, error and permission-denied states relevant to the task.
- Check for regressions in approved screens. Report commands, results, failures, skipped checks and changed files.
- If tooling is not approved or available, report the limitation and ask before installing new dependencies.

## Visual review
Check 375×667, 390×844, 820×1180, 1180×820 and 1440×900. Check safe areas, landscape, keyboard, focus, accessible labels, contrast, text scaling and touch targets. Verify compact rows, neutral white buttons, black chart background, cyan chords and orange section labels. No clipped controls, overlapping chords, unnecessary cards or horizontal page overflow. Compare against Markdown wireframes and DESIGN_SYSTEM.md. Actual iPad and Apple Pencil testing is required before claiming device compatibility.

## Acceptance checklist by feature
| Area | Checks |
|---|---|
| Shell | Four main destinations, workspace switch, responsive navigation, no performance bottom navigation. |
| Onboarding | Create/join/solo mock flows; invalid code, denied access and clear workspace context. |
| Library | Search, empty results, correct workspace records, authorized actions only. |
| Import | Preview, valid and invalid samples, unsupported format feedback, original preserved; no external service calls. |
| Editor | Visual and raw edits, chord anchors, unsaved state, validation and save behaviour according to approved spec. |
| Arrangements | Select correct version; edits do not silently overwrite unrelated arrangements. |
| Copy | Independent copies, destination permission, no private data leakage; duplicate policy pending. |
| Viewer | Compact chart, vertical scroll, horizontal navigation, long lyrics, slash/extended chords, wrapping, font scaling and capo. |
| Setlists | Recent ordering, search by name/date, reorder, service date, duplicate/archive behaviour only as approved. |
| Live | Shared song and key changes, independent scroll, personal settings, follow toggle, session end and disconnected state. |
| Notes | Personal/shared distinction, access restrictions, anchoring and resize behaviour. |
| Settings | Personal display preferences do not affect other users; workspace settings respect permissions. |

## Live synchronization test scenario
Use a mock leader and at least two mock musicians. Start a session with a song in G. Change the key to D: following musicians see D; a guitarist with capo 2 sees C shapes while concert key remains D. Nashville display retains relative degrees. Confirm the leader's personal capo does not change the session key. Check that followers retain scroll and display preferences on key changes. Navigate to another song; following devices update, independent devices do not. Resume follow and confirm current session song/key are restored. Attempt a broadcast from a non-leader and verify denial. End the session and verify status updates. Confirm the library and saved setlist remain unchanged under the proposed temporary-key policy. Use correct musical spelling; the mock preview is not a transposition algorithm.

## Phase 2 verification (not authorized yet)
Test real authentication, server-side permissions, cross-team isolation, private data isolation, invite lifecycle, simultaneous clients, unauthorized socket events, reconnect and session state recovery. Test installed PWA offline launch, downloaded chart/setlist access, local preferences, loss of network during live mode, and approved conflict policy. Verify database persistence across container restart, backups and restoration. Use authorized import samples and verify content rights. Do not claim offline support from a simulated offline banner.

## Completion gate
Report pass/fail/not run for each applicable check. Record blockers and unresolved decisions. Owner review is required before the next implementation task. A passing build alone does not establish feature acceptance.

## Authentication checks
Phase 1: mock email entry, valid/invalid/expired OTP, resend, change email, new/returning user routing, session expiry and private data isolation. Phase 2: verify actual Clerk email OTP, session restoration, logout, server-side API and socket identity validation, unauthorized access rejection and approved offline cache isolation. No password/social login or custom OTP service.

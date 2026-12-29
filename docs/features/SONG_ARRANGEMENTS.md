# Song arrangements — WorshipSync

Requirements: ARR-01–02. Read ../PERMISSIONS.md, ../MOCK_DATA.md, SONG_EDITOR.md and SONG_VIEWER.md.

## Scope
A song can contain multiple named arrangements, each with its own chart and key. A song is the library identity; an arrangement is a specific version. No automatic arrangement generation or version history UI.

## Layout (proposed)
```text
< Amazing Grace                       ...
Arrangements                      [+ New]
Original                         G     >
Acoustic                         D     >
```
Use compact rows, subtle dividers and white primary action. Arrangement selection may also appear as a compact selector in the viewer/editor. Exact entry point and default-selection rule require review.

## Behaviour
- Authorized editors create and edit arrangements; all authorized readers can select available arrangements. Personal owners manage their own versions.
- Proposed creation flow: enter a name, choose a starting chart (copy existing arrangement or blank), edit and save. A copy receives its own identity and independent chart data.
- Preserve original imported source separately. Editing one arrangement must not modify other arrangements or source content.
- Store arrangement identity with setlist entries so the intended version opens. Do not silently switch versions if an arrangement is missing. Proposed default key comes from the selected arrangement; setlist key overrides and temporary live keys remain separate.
- Arrangement selection in a personal viewer does not alter the shared song. Shared live arrangement changes are not approved; do not add that feature.
- Deletion, default arrangement designation and duplicate-name rules require approval. Do not implement destructive actions before review.

## Validation and states
Require nonblank arrangement name; validate chart before save. Handle empty/missing arrangements, read-only access and save failure. Preserve unsaved drafts. Use mock IDs and independent objects in Phase 1; no database schema migration.

## Acceptance
Create two distinct versions of one song, select each and render the correct chart/key. Editing one leaves the other and imported source unchanged. Setlist entry opens its referenced arrangement. Unauthorized creation/editing fails. Missing references show an explicit error rather than silently substituting a version.

# Song editor — WorshipSync

Requirements: EDT-01–03, ARR-02. Read ../DESIGN_SYSTEM.md, ../PERMISSIONS.md, ../FRONTEND.md, SONG_IMPORT.md and SONG_ARRANGEMENTS.md.

## Scope and access
Edit lyrics, section labels and chord positions in a selected arrangement. Personal workspace owners and authorized team editors may save changes. View-only users cannot write. Keep the original imported source intact. No automatic chord generation, collaborative editing or AI rewriting.

## Layout (proposed)
```text
<  Edit song                         [Save]
Amazing Grace                 Arrangement v
[ Visual | Source ]
VERSE 1
G             C              G
Amazing grace! How sweet the sound
[ + Chord ]                  [ + Section ]
```
Use shared dark surfaces and off-white primary actions. Visual mode uses compact monospaced chart text and blue chords. Source mode uses a plain monospaced text area. On tablets use available width without oversized controls. Exact editing gestures require review.

## Editing behaviour
- Load a draft of the selected arrangement, not the shared object itself.
- Visual mode allows editing lyrics, adding/removing/editing chord symbols and selecting their intended lyric positions. Proposed interaction: select a lyric position and open a compact chord input. Do not rely on manually inserted spaces to anchor chords.
- Support section labels and chord-only lines. Preserve blank lines and section order. Keep slash chords and extensions intact.
- Source mode edits supported chart syntax (ChordPro initially); parse into a draft and preview. Preserve unsupported directives or report them explicitly; never silently discard them. Switching modes must not lose edits. If conversion is unsafe, block the switch and explain why.
- Lyric insertions/deletions must maintain meaningful chord anchors; if an anchor is removed, flag it for correction rather than silently moving it to an unrelated word.
- Save validates and commits only the selected arrangement. Cancel/back with unsaved changes prompts discard or continue editing. No implicit change to another arrangement, imported source, or live session.
- Shared editing requires connectivity in Phase 2; personal offline editing policy remains pending. Phase 1 simulates permission, validation and save outcomes.

## Validation and states
Reject malformed chord input or unparseable source with line-specific feedback; retain the draft. Warn on unsupported syntax. Loading, missing arrangement, read-only, saving and save failure must have clear states. A failed save retains all edits. Concurrent changes in Phase 2 must not be silently overwritten; conflict handling is deferred.

## Acceptance
- Edit a lyric and a chord anchor; preview shows intended placement.
- Switch between visual and source modes without losing supported content.
- Save changes to one arrangement only; original import and other arrangements remain unchanged.
- Cancel leaves persisted data unchanged; invalid input and failed saves retain drafts.
- Unauthorized writes fail in the mock service. No real backend or parser dependency installation without approval.

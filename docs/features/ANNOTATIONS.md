# Annotations — WorshipSync

Requirements: ANN-01–03. Read ../PERMISSIONS.md, ../DESIGN_SYSTEM.md, SONG_VIEWER.md and SONG_EDITOR.md.

## Scope
Personal musician notes, sticky notes, authorized shared annotations and freehand chart drawing (including Apple Pencil where supported). Personal notes are private by default and remain separate from chart source. Shared notes are visible to authorized team members and clearly identified. No automatic sharing, collaborative drawing or handwriting recognition.

## Proposed interaction layout
```text
< Amazing Grace                  [Key: G] ...
VERSE 1
G             C              G
Amazing grace! How sweet the sound
[ Personal note indicator ]
...
```
Use a compact annotation entry in viewer controls; do not permanently occupy chart space with an editing toolbar. Proposed note editor: text, visibility indicator, save/cancel; shared visibility only when authorized and explicitly chosen. Proposed drawing mode exposes pen and exit controls; exact tools, placement, undo and eraser behaviour pending Q-12. Use muted yellow for annotation indicators, but label visibility in text as well. Keep lyrics readable and avoid obstructing chords. Do not make annotation mode intercept normal scrolling outside drawing interactions.

## Data and privacy
Separate annotation records from song and arrangement source. Candidate fields: id, ownerId, workspaceId, songId, arrangementId, visibility, type, anchor, content, revision reference. Personal records are accessible only to owner; shared records require workspace membership and approved write capabilities. Never include another user's personal notes in copies or broadcasts. Leader personal notes never propagate. Shared annotation edits are distinct from live navigation and key events. Exact sharing/copy semantics pending Q-08/Q-12. Do not assume annotations automatically transfer to another arrangement.

## Anchoring and drawing
Text notes should retain their association with chart content across transposition and display changes. Investigate stable section/line anchors and normalized drawing coordinates; do not commit to a pixel-only overlay that drifts on resize. Chart revision conflicts and re-anchoring require approval; do not silently move or delete notes. Canvas API is the proposed drawing implementation; test pointer events, stylus pressure availability, touch scrolling, orientation, zoom and palm rejection on real iPad Safari/PWA. Do not promise native Apple Pencil features unsupported by browser. Offer normal touch input where supported; report limitations.

## States and acceptance
Phase 1 mock notes and visibility, mock drawing interaction if assigned; no real sync. Test create/edit/remove personal notes, permission denial for shared edits, visibility isolation between users/workspaces, chart readability, transposition, resizing and gesture conflicts. Verify notes do not change original lyrics/chords. Show empty, save failure, missing anchor and offline states. Downloaded notes may be read offline; pending edits, cache security and conflict handling require Q-13 approval. Do not implement silent overwrite or claim actual device compatibility without testing.

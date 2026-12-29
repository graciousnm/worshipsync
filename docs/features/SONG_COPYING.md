# Song copying — WorshipSync

Requirements: CPY-01–04. Read ../PERMISSIONS.md, SONG_LIBRARY.md and SONG_ARRANGEMENTS.md.

## Scope
Copy one song, selected songs or the entire eligible team library into a personal workspace. Personal-to-team and team-to-team copying are supported subject to permissions and content rights. Copies are independent, not linked. Setlist copying remains proposed and is not in this task.

## Layout (proposed)
```text
< Songs                 3 selected  [Copy]
[x] Amazing Grace
[x] Song B
[x] Song C

Copy 3 songs to
[ Personal library                    v ]
[ Cancel ]                         [ Copy ]
```
Use shared selection controls, compact list rows and off-white primary action. Show source and destination clearly. Do not confuse filtered results with entire library selection.

## Behaviour
- Select individual, multiple or all eligible songs. Show exact count and selection scope before confirmation.
- Destination picker shows only workspaces the user may write to; exclude source. Validate read/copy rights in source and create rights in destination at execution time. Membership alone does not grant copying rights.
- Copy song metadata and eligible arrangement/chart data into new destination identities. Preserve chart anchors. Do not copy other users' private notes, annotations, membership, permissions or live state. Whether to include original import files and the user's own private notes requires approval and licensing review.
- Changes to source or destination never propagate to the other copy.
- Duplicate handling options (skip, replace, keep both) are proposed; do not implement overwrite without approval. For Phase 1 show duplicate detection and a non-destructive mock outcome; exact matching rules require review.
- Copying does not grant copyright or redistribution rights. Do not assume SongSelect licenses allow cross-team copying. Actual format and licensing review must precede production enablement for restricted content.
- Phase 2 shared copy operations require online access. Phase 1 uses mock service; no real file transfer or database.

## Validation and states
Handle no selection, no eligible destination, denied permission, restricted content, duplicates, stale workspace, partial failure and success. Report copied/skipped/failed counts; never claim failed items succeeded. Keep source unchanged. Proposed bulk operation policy: per-item results rather than silent partial success; confirm transaction policy before backend implementation.

## Acceptance
Copy one, multiple and all eligible songs with clear scope. Destination contains independent IDs and chart data. Editing a copy leaves source unchanged. Unauthorized destination/source or restricted content is rejected. No private data leaks. Duplicate cases never silently overwrite. Verify switching workspace clears stale selection.

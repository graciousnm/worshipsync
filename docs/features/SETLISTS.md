# Setlists — WorshipSync

Requirements: SET-01–10, LIV-09. Read ../DESIGN_SYSTEM.md, ../PERMISSIONS.md, ../MOCK_DATA.md, SONG_ARRANGEMENTS.md, SONG_COPYING.md and LIVE_MODE.md.

## Scope and access
Prepare ordered songs for a service in the current workspace. Authorized team members manage shared setlists; other members can view them. Personal setlists belong to their owner. Use the provisional capability matrix; do not hard-code role names as authorization. No calendar integration or automatic service scheduling.

## List layout
```text
WorshipSync                              ...
Setlists                     [+ New setlist]
[ Search setlists...                     ]
[ Sort v ]
JAN 03   Sunday Morning Worship          >
         5 songs
--------------------------------------------
DEC 31   New Year's Eve Service          >
         6 songs
--------------------------------------------
DEC 27   Sunday Morning Worship          >
         4 songs

 Songs       Setlists       Live    Settings
```
Use compact rows, date blocks, subtle dividers and white primary buttons. See design tokens. Recent creation first by default; support service-date sorting. Search by name or date. Display service date, not creation date, in date blocks. Keep archived records accessible separately; exact archive control pending.

## Detail and editing
```text
< Setlists                              ...
Sunday Morning Worship
Jan 03, 2027
1  Amazing Grace                 G     >
2  Here I Am to Worship          E     >
3  How Great Thou Art            A     >
[ + Add songs ]
```
Illustrative content and control placement, not final visual approval. Authorized users can create, rename, add/remove entries, reorder, select arrangement and set performance key. Removing an entry must not delete a library song. Open a song in the viewer. Use existing library search for adding songs. Persist ordered entry identities independently of song identity. Provide accessible reorder controls; drag gesture is proposed. Keep edits scoped to the selected workspace. Show unsaved state and avoid silently discarding changes; exact save pattern pending.

## Data and validation
Mock setlist: id, workspaceId, name, serviceDate, createdAt, archived state, ordered entries with entryId, songId, arrangementId and intended concert key. Dates must be valid; names nonblank. Service date is distinct from creation time. Required date, optional service time, timezone and duplicate name/date rejection are proposed pending Q-10. Do not silently merge duplicates. Missing songs/arrangements must be reported, not substituted. Duplicate creates an independent setlist record without editing the source; associated songs within the same workspace remain references. Cross-workspace copying follows approved copy rights and pending Q-08 rules; no private notes leak. Archive preserves service history. Exact deletion rules pending.

## States and acceptance
Handle empty list, no search matches, denied actions, missing referenced chart, loading and offline availability. Offline downloaded setlists can be viewed; shared edits require connection in Phase 2 initially. Phase 1 uses mock service state only. Verify search, both sorts, service dates, ordered entries, arrangement/key selection, duplication independence, archive retrieval, workspace isolation and denied writes. Verify phone/iPad portrait and landscape, long titles, touch targets and keyboard navigation. Do not start real persistence or networking.

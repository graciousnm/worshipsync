# Song library — WorshipSync

Requirements: LIB-01–03; read ../SCREENS.md, ../DESIGN_SYSTEM.md, ../PERMISSIONS.md, ../MOCK_DATA.md and ../REQUIREMENTS.md.

## Scope
Browse and search songs in the current workspace, open charts, and expose authorized import and selection actions. Editing, arrangements, copying and chart rendering have separate feature specifications. No external song discovery or automatic SongSelect integration.

## Layout
```text
WorshipSync                   [Workspace v]
Songs                              [Import]
[ Search songs...                         ]
Amazing Grace                          G  >
-------------------------------------------
Here I Am to Worship                   E  >
-------------------------------------------
How Great Thou Art                     A  >

 Songs      Setlists      Live     Settings
```
Compact rows, subtle dividers, dark black background, white primary action. No decorative cards or album artwork. Display title and key when known; exact secondary metadata and sort controls remain proposed. Tablet adaptation uses shared components; do not enlarge text unnecessarily.

## Interactions
- Search filters the current workspace. Proposed initial matching: case-insensitive title substring; other searchable fields and default sort require review.
- Tap a row to open its chart; return should preserve search and list position where practical.
- Import appears only for authorized users. Route to SONG_IMPORT.md flow.
- Support individual, multiple and all-song selection for copying. Proposed selection mode shows count, cancel and copy action; distinguish all workspace songs from filtered results explicitly before confirmation. Exact select-all semantics require approval.
- Authorized editing and arrangement actions route to their own flows. Do not add deletion or bulk editing shortcuts without approval.
- Changing workspace clears stale selections and refreshes the list; never copy or edit a song using an outdated workspace context.

## States
Loading: compact placeholder rows. Empty library: short message and authorized import action. No search matches: clear search option. Error: retry. Offline: show available cached songs and distinguish unavailable content; do not claim uncached charts are accessible. Permission denial: clear message and no write.

## Acceptance
Search returns only matching songs from selected workspace. Opening and returning preserves useful list context. Selection supports one, many and all eligible songs with clear scope. Unauthorized import/edit actions cannot execute in mocks. Empty and error states are readable on phone/iPad. No real database or network integration in Phase 1.

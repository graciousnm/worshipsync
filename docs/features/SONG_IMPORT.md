# Song import — WorshipSync

Requirements: IMP-01–05; read ../REQUIREMENTS.md, ../TECH_STACK.md, ../PERMISSIONS.md, ../DESIGN_SYSTEM.md and SONG_LIBRARY.md.

## Scope
Manual import of ChordPro and supported plain TXT charts; USR support depends on representative sample validation. Preserve original source separately from editable chart data. SongSelect may supply manually obtained files, subject to license and format verification. No scraping, automatic download, account integration or claim of universal format support.

## Layout
```text
< Songs                  Import songs
[ Choose files ]
Selected: Amazing Grace.cho
Title: Amazing Grace
Key: G
[ Chart preview ]
VERSE 1
G             C
Amazing grace! How sweet the sound

[ Cancel ]                 [ Import ]
```
Illustrative content; exact file picker multiplicity and metadata editing pending. Preview uses normal chart viewer styling, not a decorative card layout.

## Flow
1. Verify destination workspace and import capability.
2. Select local file(s); display filename and detected format or unsupported status.
3. Parse supported content into previewable chart structure; retain original content unchanged.
4. Show detected title/key and warnings. Missing metadata must be visibly unresolved, not invented.
5. Review preview and confirm import. Recheck permission and destination before committing.
6. Return to library with clear success or failure. Cancellation must not create a song.

## Format and safety
- ChordPro: test inline chord positions, section markers, metadata, slash and extended chords against actual samples. Preserve unknown directives in original source; warn when they cannot be represented.
- TXT: support only verified chart conventions; do not silently guess chord positions from ambiguous text. Preview and warn.
- USR: do not advertise as working until actual sample format and parser compatibility are verified.
- Treat files as untrusted data. Never execute embedded markup, scripts or commands. Render lyrics as text. File size limits, encoding handling and allowed extensions require explicit validation policy.
- Preserve original source; edits affect structured arrangement data, not the original. ChordSheetJS is a candidate subject to sample testing and approved dependency installation.
- Duplicate detection and resolution, bulk import partial failure behaviour and licensing/copy rights remain pending. Do not silently overwrite existing songs.

## Phase boundaries and states
Phase 1: mock picker/preview/result fixtures for valid, invalid, unsupported, missing metadata and duplicate cases. No real parser dependency unless separately authorized; clearly label simulated results. Phase 2: actual parsing, persistence, authorization and offline policy. Shared import is online initially. Keep recoverable errors visible and allow cancel/retry.

## Acceptance
Authorized user can review a mock chart and confirm it into the intended workspace. Cancel leaves library unchanged. Invalid/unsupported fixtures cannot be reported as successful. Original fixture remains unchanged after import/edit. Permission denial prevents writes. No unverified USR or SongSelect support claims. Preview matches chart design and fits phone/iPad.

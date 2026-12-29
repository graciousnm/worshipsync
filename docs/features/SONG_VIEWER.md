# Song viewer — WorshipSync

Requirements: VWR-01–08, LIV-05, LIV-06, LIV-11. Read ../DESIGN_SYSTEM.md, ../PERMISSIONS.md, SONG_ARRANGEMENTS.md and LIVE_MODE.md (when available).

## Scope
Reusable continuous chart viewer for library, setlist and live contexts. Same viewer for leader and musician. No separate leader dashboard or section-by-section commands.

## Layout
```text
< Sunday Morning Worship                 LIVE
Amazing Grace                  [Key: G v]  ...
2 of 5 songs
---------------------------------------------
VERSE 1
G             C              G
Amazing grace! How sweet the sound
G                   D
That saved a wretch like me!

VERSE 2
...
---------------------------------------------
< Previous                             Next >
```
The compact header and optional previous/next footer are proposed defaults. Hide main bottom navigation during performance. Library context omits live status and setlist navigation. Use #101114 chart background (not navy), #D5DCE6 lyrics, #49B4DF chords, #E58B42 section headings. JetBrains Mono proposed; compact adjustable font and line spacing. White primary buttons, dark secondary controls. Refer to design tokens; no cards or large key displays. Keep chart area dominant.

## Chart rendering
- Render structured chord anchors above associated lyrics; never depend on manual spacing. Handle repeated sections, blank lines and chord-only lines.
- Preserve anchors on resize, wrapping and font changes. Long chord labels must not overlap; wrapping must keep associated lyrics and chords together. Do not clip content.
- Vertical scrolling is independent. Horizontal swipe in performance context navigates songs; avoid accidental navigation during vertical scrolling or annotation gestures. Previous/next controls offer an accessible alternative. No forced section progression.
- Personal display settings include font size, line spacing, chord display and capo. Changes affect only the current musician. Exact ranges and preference persistence scope require review.

## Musical behaviour
Keep original arrangement key, effective concert key and displayed chord shapes distinct. Transpose root and slash bass by semitone interval; preserve quality/extensions. Example G/B to A/C# when transposing up two semitones. Use key-aware enharmonic spelling; test flats and sharps. Capo 2 in concert D displays C shapes, without changing concert key. Nashville numbers are relative to concert key and preserve chord quality and bass relationships; exact notation conventions require review. Unsupported symbols must be reported rather than silently corrupted.

Outside live mode, transposition is a viewer change unless explicitly saved through an authorized editing flow. In live mode the authorized leader selects a concert key from a compact control; following musicians receive it, retain personal capo/number preferences and keep independent scrolling. Independent musicians are not forced to change. Live key changes are temporary by default; explicit persistence is proposed, not approved. Never modify original source implicitly.

## States and acceptance
Handle loading, missing chart, unavailable offline chart, malformed data and lost live connection. Cached charts remain usable independently; show stale session state without blocking reading. Test portrait and landscape, compact type, wrapping, slash/extended chords, capo, Nashville, swipe and independent scroll. Mock leader key change must update followers but not independent viewers or saved arrangements. No real sockets or backend in Phase 1.

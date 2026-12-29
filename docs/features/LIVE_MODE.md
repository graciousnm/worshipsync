# Live mode — WorshipSync

Requirements: LIV-01–11, SET-04, VWR-01–08. Read ../DESIGN_SYSTEM.md, ../PERMISSIONS.md, ../TESTING.md, SETLISTS.md and SONG_VIEWER.md.

## Scope
Live is a main navigation destination for permanent teams. Authorized leaders start a session from a prepared setlist. Team members discover the active session without a fresh invitation code. Following is optional; default follow song changes, independent vertical scrolling. No separate leader dashboard, forced section progression or complex control panel. Personal workspace live behaviour remains pending Q-11.

## Discovery layout
```text
Live
Sunday Morning Worship           LIVE
[ Join session ]
----------------------------------------
Recent setlists
[ Search setlists... ]          [Sort v]
JAN 03  Sunday Morning Worship       >
DEC 31  New Year's Eve Service       >

 Songs     Setlists     Live    Settings
```
Show active session only when present. Use recent creation order and service-date sorting/filtering. Authorized users can select a setlist and start a session; confirmation layout pending. Others may view or join, not start without permission. Exact simultaneous session policy pending; do not invent it.

## Performance layout (leader)
```text
< Sunday Morning Worship             LIVE
Amazing Grace               [Key: G v] ...
2 of 5 songs
-----------------------------------------
VERSE 1
G             C              G
Amazing grace! How sweet the sound
G                   D
That saved a wretch like me!

VERSE 2
...
-----------------------------------------
< Previous                         Next >
```
Use the same reusable viewer for everyone. Compact toolbar and footer are proposed; chart dominates. Same black #101114 background, cyan chords, orange headings, compact monospaced text. No large key display, leader heading, cards or main bottom navigation. Swipe horizontally between songs; scroll vertically. Previous/next controls provide accessible alternatives. Key control opens a compact selector; use white selection styling. Musicians see current concert key and personal display controls but no broadcast control. Provide a clear follow/independent state without wasting chart space.

## Synchronization rules
| Action | Following musician | Independent musician |
|---|---|---|
| Leader changes song | Opens selected song | No forced navigation |
| Leader changes concert key | Updates effective key and displayed chords | No forced key change |
| Leader scrolls | No effect | No effect |
| Leader changes capo/font/notes | No effect | No effect |
| Session ends | Active status removed; chart remains available | Active status removed |

Only authorized session leader broadcasts song/key changes. Starting and controlling are distinct capabilities. Personal capo is applied after concert-key transposition: concert D with capo 2 displays C shapes. Nashville numbers remain relative to concert key. Keep chart anchors and independent reading position during key changes; do not force scroll. A musician can stop following, navigate independently and rejoin the current leader song/key. Exact behaviour when swiping while following and whether independent mode can retain key-only following require approval. Do not broadcast musician navigation. Temporary live key override is the proposed default; never implicitly modify library arrangement or saved setlist. Explicit save-back is not approved.

## Mock and future integration
Mock session state includes workspace, session ID, leader ID, setlist ID, current entry, effective concert key and active status; per-viewer follow state and display preferences remain separate. Simulate two viewers, leader changes, denied broadcasts, session end and connectivity loss using mock services. No real Socket.IO in Phase 1. In Phase 2 authenticate via Clerk and enforce membership/session authority server-side on every event; validate entry and key. Reconnection must obtain authoritative current session state, not blindly replay stale events. Exact event protocol, session persistence, leader transfer, overrides and reconnect policy belong to backend review.

## Acceptance
Verify active discovery, authorized start/end, song and key changes across mock viewers, independent scroll, independent navigation, rejoin, personal capo/number display, denied broadcasts and unchanged source arrangement/setlist. On loss of connection show stale/disconnected state without blocking downloaded charts. Do not claim live sync is production-ready from mocks. Test phone/iPad portrait and landscape, swipe vs scroll vs drawing gestures, and compact toolbar. Optional scroll following is not approved for implementation.

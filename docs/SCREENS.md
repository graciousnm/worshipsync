# SCREENS.md — WorshipSync

Read REQUIREMENTS.md, DESIGN_SYSTEM.md, DESIGN_REFERENCES.md and FRONTEND.md first. This is a screen inventory and proposed layout guide, not authorization to implement every screen at once. Feature specifications will refine interactions. Pending decisions in REQUIREMENTS.md remain pending.

## Screen inventory

| Screen | Entry | Main content |
|---|---|---|
| Account access | App entry | Email entry and Continue (mock OTP request) |
| OTP verification | After email entry | Code input, Verify, resend and change email |
| Profile completion | New account | Profile fields pending; then workspace onboarding |
| Onboarding | First use | Create Team, Join Team, Solo |
| Create Team | Onboarding/workspace selector | Team name and invitation information |
| Join Team | Onboarding/workspace selector | Invite code |
| Workspace selector | App shell | Personal workspace and joined teams |
| Songs | Main navigation | Search, song rows, authorized import and selection actions |
| Song viewer | Song row | Chart, key, capo, display options, notes |
| Song import | Songs | File selection, preview, validation, confirmation |
| Song editor | Authorized song action | Visual chord/lyric editor and raw source editor |
| Arrangements | Song actions | Available arrangements and authorized editing |
| Copy songs | Song selection | Destination workspace and confirmation |
| Setlists | Main navigation | Search, date rows, sorting, authorized creation |
| Setlist detail | Setlist row | Ordered songs, arrangement and key, authorized editing |
| Setlist editor | Create/edit action | Name, service date, song selection and order |
| Live | Main navigation | Active team session and recent setlists |
| Live viewer | Start/join session | Continuous chart with compact performance controls |
| Settings | Main navigation | Personal display preferences and workspace settings |
| Team members/permissions | Authorized settings action | Members, roles, approved permission controls |

## App shell

```text
WorshipSync                       [Workspace v]
Songs                                  [Import]
[ Search songs...                             ]
Amazing Grace                              G  >
------------------------------------------------
Here I Am to Worship                       E  >
------------------------------------------------
How Great Thou Art                         A  >

 Songs       Setlists       Live       Settings
```

Use compact rows, off-white primary actions, subtle dividers and dark black background. Import is permission-dependent. Workspace selector placement is proposed. No dashboard or welcome banner. For the approved Songs screen, keep the four-item bottom navigation on phones, iPads in portrait, iPads in landscape and desktop; do not introduce a tablet sidebar. On wider screens reuse the same components and hierarchy without automatically enlarging typography.

## Setlists

```text
WorshipSync                              ...
Setlists                       [+ New setlist]
[ Search setlists...                         ]
 JAN 03   Sunday Morning Worship           >
          5 songs
----------------------------------------------
 DEC 31   New Year's Eve Service           >
          6 songs
----------------------------------------------
 DEC 27   Sunday Morning Worship           >
          4 songs

 Songs       Setlists       Live       Settings
```

Use service dates in rows, creation recency for default ordering. Sorting by service date is supported. The sample dates and counts are illustrative; use consistent fixtures in the implementation. Archived setlists remain accessible; exact archive control pending.

## Live landing screen

```text
Live
[Active session: Sunday Morning Worship] [Join]
[ Search setlists...                         ]
Recent setlists
 JAN 03   Sunday Morning Worship           >
 DEC 31   New Year's Eve Service           >

 Songs       Setlists       Live       Settings
```

Active session row appears only when a session exists in the current team. Authorized users may start a session from a selected setlist. Members do not enter another invite code. Solo Live behavior is pending.

## Live viewer (leader)

```text
< Sunday Morning Worship                 LIVE
Amazing Grace                      [Key: G v] ...
2 of 5 songs
----------------------------------------------
VERSE 1
G             C              G
Amazing grace! How sweet the sound
G                       D
That saved a wretch like me!

VERSE 2
...
----------------------------------------------
< Previous                          Next >
```

Same chart component for leader and musicians. No large key display or leader dashboard. Chart uses #101114, compact monospaced lyrics, cyan chords and orange headings. Hide main navigation. Key picker opens on demand; selecting a key updates session concert key for followers. Musicians retain independent scrolling, personal capo and display preferences. Musician toolbar shows follow status and personal controls instead of shared key controls. Previous/next footer is an approved layout direction; exact control sizes remain adjustable. Horizontal swipe navigates songs; vertical scroll reads chart. Wireframe chord placement is illustrative only.

## Other screens and states

Use feature documents for detailed editor, import, arrangements, copying and settings layouts. Do not invent controls to fill space. Each applicable screen must account for loading, empty, error, permission denial and offline states. Preserve chart access when cached data exists. Use accessible labels, safe areas and touch targets. Review phone/tablet layouts before approval.

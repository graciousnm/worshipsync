# WorshipSync — Product Requirements

Status: Draft for owner review
Active phase: Phase 1 — Frontend design and interaction

## 1. Authority and use

Read root `AGENTS.md` and `docs/PROJECT.md` before using this document. This is the master functional requirements register, not an implementation prompt. Approved direction means the product capability has been agreed in planning; it does not authorize implementation without an assigned task and approved detailed specification. Pending items must not be implemented by assumption. If documents conflict, ask the owner. Preserve requirement IDs when refining specifications; do not silently change scope or acceptance criteria.

Phase 1 uses typed mock services and realistic fixtures, with local client-side interactions where specified. Phase 2 connects production services only after explicit owner authorization. A simulated workflow is not proof of production security, persistence, offline availability or multi-device synchronization.

## 2. Approved product direction

The following register records the agreed direction. The acceptance column describes the intended observable outcome, not a complete test plan. Exact screen layouts, controls, validation and edge cases require the corresponding feature specification.

### 2.1 Application shell and workspaces

| ID | Requirement | Acceptance outcome |
| --- | --- | --- |
| APP-01 | Mobile and tablet first PWA, with desktop support. | Approved screens are usable on phones, iPads and desktop. |
| APP-02 | Dark interface; light lyrics and blue chords. | Chart chords are visually distinct from lyrics; exact tokens follow the approved design system. |
| APP-03 | Main navigation: Songs, Setlists, Live, Settings. | All four destinations are available in the normal application shell. |
| WSP-01 | Initial choices: Create Team, Join Team or Solo. | Each approved onboarding path leads to the appropriate workspace. |
| WSP-02 | Persistent team membership using team invite codes. | Members join a team once rather than entering a new code for every service. |
| WSP-03 | Personal workspace for each account and support for multiple teams. | Users can switch between personal and joined team workspaces. |
| WSP-04 | Separate workspace content. | Songs and setlists from one workspace do not silently appear in another. |
| WSP-05 | Individual accounts and personal preferences. | Personal information is associated with the correct user. Real account access is Phase 2. |
| AUTH-01 | Clerk email OTP only. | Users sign up and sign in by email code; no password or social login. |
| AUTH-02 | Clerk handles OTP delivery and sessions. | No custom OTP or separate email delivery service. |
| AUTH-03 | Local team membership and permissions. | Verified Clerk identity maps to a local user; server enforces local permissions. |
| AUTH-04 | Restore valid sessions and support approved offline chart access. | Returning users avoid unnecessary sign-in; protected online access requires valid authentication. |
| AUTH-05 | Mock authentication in Phase 1. | No real Clerk integration or email delivery until Phase 2 approval. |
| PER-01 | Admin, Moderator and Member roles scoped to each team. | The same user can have different roles in different teams. |
| PER-02 | Configurable role permissions. | Authorized administrators can configure approved capabilities; restricted actions follow the permission specification. |
| PER-03 | Private personal notes and preferences. | Personal information is not unintentionally shared with other musicians. |

### 2.2 Song library and imports

| ID | Requirement | Acceptance outcome |
| --- | --- | --- |
| LIB-01 | Centralized song library within each workspace. | Users can browse and open songs in the selected workspace. |
| LIB-02 | Song search and organization. | Users can locate songs through approved search and organization controls. |
| LIB-03 | Individual, multiple and all-song selection for copying. | Users can select the intended scope without selecting every song individually. |
| IMP-01 | Manual ChordPro import. | Supported sample files produce usable charts. |
| IMP-02 | Manual plain TXT import. | Supported text chart samples produce usable charts. |
| IMP-03 | Manual USR import, subject to actual format validation. | Verified supported USR samples import correctly; unsupported formats are not represented as supported. |
| IMP-04 | Preserve original imported chart content. | Editing an arrangement does not silently overwrite the retained original. |
| IMP-05 | Safe handling of imported content. | Imported files are treated as data, never executable content. |

### 2.3 Song editing and arrangements

| ID | Requirement | Acceptance outcome |
| --- | --- | --- |
| EDT-01 | Visual chord and lyric editor. | Users can edit lyrics and chord placement through approved interactions. |
| EDT-02 | Source editor for chart text. | Users can edit supported chart source and see the corresponding chart. |
| EDT-03 | Preserve chord-to-lyric alignment. | Editing and rendering maintain intended chord placement. |
| ARR-01 | Multiple arrangements per song. | Users can maintain and select distinct versions of a song. |
| ARR-02 | Separate arrangement editing. | Editing one arrangement does not silently change other arrangements or the original import. |
| CPY-01 | Copy songs from team to personal workspace, individually, in bulk or as an entire library. | Authorized copies appear in the selected destination. |
| CPY-02 | Copy personal songs to a team or between teams, subject to permissions and content rights. | Copy operations respect source and destination access rules. |
| CPY-03 | Independent copies. | Changes to a copied song do not alter the source song. |
| CPY-04 | Respect applicable licensing and permissions. | Copying is not assumed to grant rights to reproduce or distribute copyrighted content. |

### 2.4 Chart viewer and performance

| ID | Requirement | Acceptance outcome |
| --- | --- | --- |
| VWR-01 | Full continuous chord chart with vertical scrolling. | Musicians can read ahead without waiting for a leader. |
| VWR-02 | Chords displayed above the associated lyrics where applicable. | Chord placement remains readable across supported layouts. |
| VWR-03 | Transposition. | Supported chords transpose correctly without changing lyrics or silently editing the shared original. |
| VWR-04 | Capo settings. | Musicians can use approved capo display behaviour independently. |
| VWR-05 | Nashville number display. | Supported chords can be displayed relative to the selected key. |
| VWR-06 | Personal chart display preferences. | A musician's display choices do not change another musician's chart. |
| VWR-07 | Swipe horizontally between songs in performance context. | Musicians can navigate songs while retaining vertical chart scrolling. |
| VWR-08 | Distraction-free performance view. | The chart remains the focus; exact control visibility follows the screen specification. |

### 2.5 Setlists

| ID | Requirement | Acceptance outcome |
| --- | --- | --- |
| SET-01 | Create named setlists with ordered songs. | Authorized users can prepare a setlist and open its songs in order. |
| SET-02 | Service date distinct from creation date. | The displayed service date identifies the intended service; creation date supports recency sorting. |
| SET-03 | Search/filter by name or date. | Typing a matching name or date narrows the list. |
| SET-04 | Recently created setlists appear first by default; support sorting by service date. | Recent setlists are easy to find, including from Live. |
| SET-05 | Distinguishable setlist names and dates. | Repeated service titles are clearly differentiated by service date; identical name/date collisions require an approved validation rule. |
| SET-06 | Reorder songs. | The saved order matches the user's approved reordering action. |
| SET-07 | Duplicate a setlist for another service. | A new setlist can reuse a previous selection without changing the source. |
| SET-08 | Preserve previous setlists and support archiving. | Past services remain accessible without cluttering the active list. |
| SET-09 | Copy team setlists to personal workspace, subject to content rights. | The copy is usable under the approved associated-song and arrangement copying rules. |
| SET-10 | Setlist song keys and arrangement selection. | The intended performance version and key are available in the viewer. |

### 2.6 Live mode

| ID | Requirement | Acceptance outcome |
| --- | --- | --- |
| LIV-01 | Dedicated Live destination in main navigation. | Musicians can reach Live directly. |
| LIV-02 | Authorized members can start a session using a prepared setlist. | The selected setlist becomes the session context. |
| LIV-03 | Active session discoverable within the existing team. | Members do not need a new invitation code for each service. |
| LIV-04 | Optional following of leader song changes. | A following musician receives song changes; an independent musician is not forced to follow. |
| LIV-05 | Independent vertical scrolling and reading ahead. | Leader navigation does not force musicians through individual sections. |
| LIV-06 | Leader uses the normal full chart viewer. | No complex separate control dashboard is required. |
| LIV-07 | Stop following and rejoin an active session. | Musicians can return to independent use and resume following. |
| LIV-08 | Authorized session ending. | Ending a session removes its active status without deleting the setlist. |
| LIV-09 | Fast setlist discovery on Live page. | Recent setlists and typed filtering avoid long manual searches. |
| LIV-10 | Connectivity loss does not block downloaded charts. | Musicians can continue independently when live synchronization is unavailable. |
| LIV-11 | Authorized leader can transpose the current live song for following musicians. | Following devices receive the concert key change while retaining personal capo, display preferences and independent scrolling. |

### 2.7 Annotations and settings

| ID | Requirement | Acceptance outcome |
| --- | --- | --- |
| ANN-01 | Personal musician notes and sticky notes. | Notes remain available to their owner and are not shared by default. |
| ANN-02 | Authorized shared annotations. | Shared notes are distinguishable from personal notes and respect team permissions. |
| ANN-03 | Freehand chart annotations, including Apple Pencil where supported. | Supported drawing input works on target devices; limitations are reported rather than hidden. |
| CFG-01 | Settings for account, workspace, team and approved display preferences. | Users can reach settings appropriate to their role and context. |

### 2.8 Offline access and reliability

| ID | Requirement | Acceptance outcome |
| --- | --- | --- |
| OFF-01 | Offline access to downloaded songs and setlists. | Previously downloaded content opens when the server is unreachable. |
| OFF-02 | Local chart operations, including transposition. | Supported chart operations do not require a server connection. |
| OFF-03 | Local personal notes within the supported offline workflow. | Supported notes remain available locally; synchronization behaviour follows the approved specification. |
| OFF-04 | Graceful loss of live connectivity and recovery. | Loss of connection does not block chart reading; reconnect behaviour follows the approved synchronization rules. |
| OFF-05 | No production shared offline editing initially. | Shared chart editing remains online unless the owner approves a conflict-resolution design. |

## 3. Pending decisions — do not implement by assumption

| ID | Question requiring owner approval |
| --- | --- |
| Q-01 | Final logo, tagline, colour tokens, typography, spacing and responsive navigation layouts. |
| Q-02 | Clerk email OTP approved; exact profile fields, email change/recovery, account deletion, session configuration and offline access policy pending. |
| Q-03 | Invite code expiry, reuse, revocation, member removal and ownership transfer. |
| Q-04 | Exact default role permission matrix and restrictions on administrator changes. |
| Q-05 | Song metadata, organization controls, search fields and duplicate detection. |
| Q-06 | Actual TXT/USR format variants, supported ChordPro directives and import error handling; obtain representative authorized files. |
| Q-07 | Exact editor controls, save behaviour, revision history and source round-trip rules. |
| Q-08 | Duplicate copy handling (skip, replace, keep both), which arrangements and notes are included, and associated-song handling when copying setlists. Private notes must not leak. |
| Q-09 | Chord spelling, slash/extended chords, capo conventions, Nashville notation, wrapping and unsupported chord behaviour. |
| Q-10 | Setlist name/date uniqueness validation, optional service time, timezone, date defaults, archive controls and search/sort options. |
| Q-11 | Personal workspace Live behaviour, live status indicator, session start confirmation, session leadership transfer and optional scroll following. Independent scrolling is the agreed default. |
| Q-12 | Annotation anchoring across transposition, resizing and chart revisions; drawing tools and actual Apple Pencil behaviour. |
| Q-13 | Offline download selection, cache limits, pending note changes, reconnection and conflict handling. |
| Q-14 | Exact screen states, accessibility details, gestures and acceptance tests for each feature. |
| Q-15 | Export formats and workflows, including proposed ChordPro export. |
| Q-16 | Content-provider licensing and rights for storing, editing and copying charts; no assumed permission from a subscription. |

These questions are not a backlog of automatically approved features. Some options may be rejected. Ask only when the answer materially affects the assigned task; do not block unrelated work.

## 4. Explicit exclusions

- Native iOS/Android apps, Capacitor and app store distribution.
- Automatic SongSelect or other provider integrations, scraping or unapproved copyrighted chart distribution.
- Forced section-by-section live control, complex leader dashboards and unrelated live commands.
- Separate calendar or church scheduling system.
- Billing, social networking, church administration and unrelated features.
- Enterprise infrastructure, separate database servers, microservices and unnecessary external services.
- Production backend, real authentication, production database, real multi-device synchronization and production offline synchronization during Phase 1.
- Any feature not approved by the owner, even if it exists in a competing app.

## 5. Non-functional requirements

| ID | Requirement |
| --- | --- |
| NFR-01 | Prefer simple, maintainable architecture and the approved technology stack. |
| NFR-02 | Keep UI components separate from typed mock services and reusable chord-processing logic. |
| NFR-03 | Prioritize legible charts, touch usability and independent performance navigation. Verify actual device behaviour before claiming support. |
| NFR-04 | Respect workspace isolation, personal privacy and server-side authorization in Phase 2. Frontend role simulation is not security. |
| NFR-05 | Treat imported content as untrusted; use original or verified public-domain fixtures unless authorized otherwise. |
| NFR-06 | Preserve approved designs during backend integration unless the owner authorizes changes. |
| NFR-07 | Production storage must be persistent and backed up; backup procedures require backend specification and testing. |
| NFR-08 | Report known limitations, failed tests and unverified device behaviour. Do not claim successful functionality based solely on a mock or build. |

## 6. Feature specification mapping

| Specification under docs/features/ | Requirement groups |
| --- | --- |
| AUTHENTICATION.md | WSP-01, WSP-05, AUTH-01–AUTH-05 |
| WORKSPACES.md | WSP, PER |
| SONG_LIBRARY.md | LIB |
| SONG_IMPORT.md | IMP |
| SONG_EDITOR.md | EDT |
| SONG_ARRANGEMENTS.md | ARR |
| SONG_COPYING.md | CPY, LIB-03 |
| SONG_VIEWER.md | VWR |
| SETLISTS.md | SET |
| LIVE_MODE.md | LIV |
| ANNOTATIONS.md | ANN |
| SETTINGS.md | CFG, PER, VWR-06 |

Cross-cutting specifications: `FRONTEND.md`, `DESIGN_SYSTEM.md`, `SCREENS.md`, `USER_FLOWS.md`, `PERMISSIONS.md`, `MOCK_DATA.md`, `TESTING.md` and, during Phase 2, `BACKEND.md`, `DATABASE.md`, `API.md`, `OFFLINE_SYNC.md`.

## 7. Implementation and acceptance gates

1. Owner approves the relevant detailed feature specification and resolves material open questions.
2. Owner assigns a bounded implementation task referencing requirement IDs and acceptance criteria.
3. Agent implements only the assigned scope within the active phase and reports verification, limitations and changed files.
4. Owner reviews the design and behaviour. Implementation completion does not equal owner approval.
5. Approved changes are recorded in the relevant specifications and decision log; requirement IDs remain traceable.

Do not start the next feature automatically. Do not begin Phase 2 merely because frontend screens are complete. Do not silently fill gaps in this register.

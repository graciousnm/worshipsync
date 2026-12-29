# MOCK_DATA.md — WorshipSync

## Purpose

Use deterministic, typed fixtures behind the mock service boundary. No real church member information, credentials, paid song charts or external provider calls. All IDs and names below are fictional examples. Fixture schema is a frontend contract proposal, not a database schema.

## Workspaces and users

| ID | Name | Type |
|---|---|---|
| ws-personal | Personal | Personal (owned by u-01) |
| ws-team-01 | Grace Worship Team | Team |
| ws-team-02 | Community Worship Team | Team |

| User ID | Display name | Team 01 role | Team 02 role |
|---|---|---|---|
| u-01 | Alex | Admin | Member |
| u-02 | Jordan | Moderator | None |
| u-03 | Sam | Member | None |

Default mock account u-01, workspace ws-team-01. Test alternate users through fixture/test configuration, not an unapproved production role-switching screen. Mock invite code GRACE-DEMO is not a real secret.

## Songs

Use public-domain hymn text where verified, or original synthetic lyrics. Titles may be used as metadata without reproducing protected lyrics. Use synthetic chart bodies for songs whose rights are not verified. Chord placements below are test data, not an authoritative musical arrangement.

| ID | Workspace | Title | Base key |
|---|---|---|---|
| s-01 | ws-team-01 | Amazing Grace | G |
| s-02 | ws-team-01 | Here I Am to Worship | E |
| s-03 | ws-team-01 | How Great Thou Art | G |
| s-04 | ws-team-01 | Blessed Assurance | D |
| s-05 | ws-team-01 | Great Is Thy Faithfulness | C |
| s-06 | ws-team-01 | Holy, Holy, Holy | D |
| s-09 | ws-team-01 | Morning Praise (demo) | D |
| s-10 | ws-team-01 | Song of Thanks (demo) | C |
| s-07 | ws-personal | Amazing Grace | C |
| s-08 | ws-team-02 | Morning Praise (demo) | E |

Example structured chart fixture (proposed shape):

```json
{
  "id": "a-01",
  "songId": "s-01",
  "name": "Standard",
  "baseKey": "G",
  "sections": [{"id":"sec-01","label":"VERSE 1","lines":[
    {"id":"ln-01","lyrics":"Amazing grace! How sweet the sound","chords":[{"offset":0,"symbol":"G"},{"offset":15,"symbol":"C"},{"offset":27,"symbol":"G"}]},
    {"id":"ln-02","lyrics":"That saved a wretch like me!","chords":[{"offset":0,"symbol":"G"},{"offset":20,"symbol":"D"}]}
  ]}],
  "originalSource": "{title: Amazing Grace}\n{key: G}\n[G]Amazing grace! [C]How sweet the [G]sound"
}
```

Offsets are illustrative zero-based lyric positions; implementation must define consistent indexing and validate source round-trip. The source sample is partial and not a canonical round-trip fixture. Include additional fixtures for slash chords, extended chords, repeated sections, long lines, empty lyrics and malformed source. Use one default arrangement per song plus a second arrangement for s-01 to test selection.

## Setlists

Dates are fixed ISO calendar dates, not relative to the current clock. All records belong to ws-team-01.

| ID | Name | Service date | Created (UTC) | Song order |
|---|---|---|---|---|
| sl-01 | Sunday Morning Worship | 2027-01-03 | 2026-12-28T12:00:00Z | s-02,s-01,s-03,s-04,s-05 |
| sl-02 | New Year's Eve Service | 2026-12-31 | 2026-12-26T12:00:00Z | s-01,s-02,s-03,s-04,s-05,s-06 |
| sl-03 | Sunday Morning Worship | 2026-12-27 | 2026-12-20T12:00:00Z | s-01,s-03,s-04,s-05 |

Each entry has its own stable ID, song ID, arrangement ID, position and intended concert key. Derive displayed song counts from entries. Add an archived fixture separately to test history. Test creation-date sorting with a service-date order that differs from creation order.

## Live and preferences

Default: no active session. Active scenario: session live-01, workspace ws-team-01, setlist sl-01, leader u-01, current entry second (s-01), concert key G. u-02 and u-03 follow. Simulate leader change G → A; follower with capo 2 displays G shapes while concert key is A. Independent follower does not receive forced key/navigation updates. Resuming follow loads current session state. Keep personal scroll, capo and font size separate from shared session state.

| User | Chart font size | Capo (test) | Notation |
|---|---|---|---|
| u-01 | 13px | 0 | Chords |
| u-02 | 11px | 2 | Chords |
| u-03 | 15px | 0 | Nashville numbers |

Personal note fixture: u-02, s-01, text 'Watch the transition'. Shared annotation fixture: team-scoped note 'Repeat verse only if directed'. Anchoring format remains pending. Do not show u-02 private note to u-01.

## Required mock scenarios

Normal populated library; empty personal workspace; empty search; invalid invite; unauthorized edit; malformed import; independent copy; archived setlist; active/inactive live session; leader key change; independent follower; reconnect simulation; offline cached/uncached chart; loading and service error. Keep scenarios deterministic and resettable for tests. Simulate service errors without adding production-only debug controls.

## Boundaries

No real authentication, network synchronization, database, external imports or actual offline guarantees in Phase 1. Use typed service methods with predictable results. Mock IDs and types may evolve internally but must preserve workspace separation, privacy and stable chart references. Pending feature decisions must not be silently resolved by fixture design.

## Authentication fixtures
Use fictional email addresses under example.com and a deterministic mock verification result. Include valid, invalid, expired, resend failure, new and returning identity and expired session scenarios. Never send real email or store real OTPs or tokens.

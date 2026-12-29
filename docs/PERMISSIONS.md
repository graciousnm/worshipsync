# PERMISSIONS.md — WorshipSync

## Approved principles

Roles are Admin, Moderator and Member, scoped to each team. Administrators can configure approved role capabilities. A user can be Admin in one team and Member in another. Every user has a personal workspace. Private notes and display settings are not shared. Shared live transposition is restricted to authorized session leadership.

## Proposed default matrix — Q-04 requires approval

This is a candidate matrix for mock UI review, not final authorization policy. A = Admin, M = Moderator, U = Member. Yes means proposed capability, not unconditional permission.

| Capability | A | M | U |
|---|---|---|---|
| View team songs/setlists | Yes | Yes | Yes |
| Follow live session | Yes | Yes | Yes |
| Personal notes/display/capo | Yes | Yes | Yes |
| Import/edit shared songs | Yes | Yes | No |
| Manage shared arrangements | Yes | Yes | No |
| Edit shared annotations | Yes | Yes | No |
| Create/edit/reorder/duplicate/archive setlists | Yes | Yes | No |
| Start live session | Yes | Yes | No |
| Delete shared songs | Yes | No | No |
| Manage team members/invites | Yes | No | No |
| Configure team permissions | Yes | No | No |
| Manage team settings | Yes | No | No |
| Copy eligible team songs to personal | Yes* | Yes* | Yes* |

* Subject to approved copy rules and content rights. Destination writes require destination permission. Do not assume team membership grants reproduction rights.

## Live session authority

Starting a session and controlling an active session are distinct capabilities. Only the authorized session leader may broadcast song changes or concert-key changes. Other musicians may use independent navigation and personal display controls without broadcasting. Ending a session requires authorized session control. Exact admin override and leadership transfer are pending. Do not infer that every moderator can control every active session.

## Personal workspace and privacy

Users manage their own personal records subject to content rights. Team role does not grant access to another user's private notes or preferences. Copy operations must not include another person's private data. Shared annotations must be visibly distinguished from personal ones. Personal capo never changes the concert key for other musicians.

## Enforcement

Phase 1: use a typed mock capability check and test allowed/denied UI states. Hide or disable unauthorized actions consistently; show a clear denial if an action is attempted. This is not security enforcement.

Phase 2: authenticate identity and check workspace membership, capability and resource ownership on every relevant API and live event. Never trust role, workspace or session-leader claims supplied by the client. Reject unauthorized writes and broadcasts. Revalidate access after membership or permission changes. Exact API and data model belong to backend specifications.

## Pending decisions

Default matrix, configurable capability boundaries, creator/owner safeguards, invitation expiry/revocation, member removal, ownership transfer, session control overrides, and copy rights. Do not implement these as final policy without approval. Use least privilege for unresolved mock actions and label provisional behavior in the completion report.

Clerk verifies account identity in Phase 2; WorshipSync remains the authority for team membership, roles and capabilities. Do not use Clerk Organizations or trust client-provided user IDs.

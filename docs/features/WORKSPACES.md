# Workspaces — WorshipSync

Requirements: WSP-01–05; see ../PERMISSIONS.md, ../USER_FLOWS.md, ../DESIGN_SYSTEM.md and ../MOCK_DATA.md.

## Purpose and scope
Permanent team membership, personal workspace for every account, and switching among joined teams. No per-service membership code. Team content is shared within its workspace; personal content and preferences remain private.

## Onboarding and switching
```text
WorshipSync
Choose how to get started
[ Create Team ]
[ Join Team   ]
[ Solo        ]
```

New users reach this workspace choice after completing the separate profile setup screen. Workspace choice is not implemented in the current profile task.
```text
Create Team
Team name [________________]
[ Create team ]
```
```text
Join Team
Invite code [______________]
[ Join team ]
```
```text
Workspace selector
✓ Personal
  Worship Team
  Youth Worship Team
  Create Team
  Join Team
```
Use compact lists and neutral white primary buttons. Selector placement follows SCREENS.md; no separate dashboard. Team names shown are illustrative.

## Behaviour and permissions
- Solo opens the personal workspace; it does not prevent joining a team later.
- Creating a team establishes a team workspace. Creator as Admin and joiner as Member are proposed defaults for mock review, not final ownership policy.
- Join by invite code once. Successful membership persists across mock navigation. Rejoining an existing team must not create duplicate membership.
- Show only personal and joined workspaces. Switch library, setlists, live session context and capability checks together. Do not merge content across teams.
- Private notes and preferences remain scoped to their owner. Team roles are scoped to the selected team.
- Team management and invitation controls follow the provisional permission matrix. Reusable/revocable codes and ownership safeguards are pending.
- If switching during live performance, do not silently broadcast or end a session; exact exit confirmation and rejoin behaviour require approval.

## Validation and states
Require nonblank team name and invite code for mock submission. Trim outer whitespace; exact lengths, code format and case rules pending. Show invalid code, unavailable team, loading, no joined teams and permission denial states. Keep input on recoverable error. Offline cached workspace viewing is separate from online membership changes; do not simulate successful offline membership writes.

## Acceptance
Create, Join and Solo routes reach correct mock workspaces. Joining twice does not duplicate membership. Switching changes all workspace-scoped data and role checks. A user with different roles in two teams sees corresponding controls. No private data leaks. Phone/tablet selector is usable and keyboard accessible.

## Pending
Invite expiry, revocation, member removal, ownership transfer, duplicate team names and live workspace switching. Phase 1 mock only; backend membership enforcement is deferred.

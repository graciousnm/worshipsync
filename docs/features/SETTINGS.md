# Settings — WorshipSync

Requirements: CFG-01, VWR-01–08, ANN-01, OFF requirements. Read ../DESIGN_SYSTEM.md, ../PERMISSIONS.md, AUTHENTICATION.md, WORKSPACES.md and SONG_VIEWER.md.

## Scope
Settings provides access to account, workspace, team and approved personal chart preferences. Keep settings compact and grouped. No unrelated dashboard, billing, notification system, social integrations or theme marketplace.

## Layout
```text
Settings
Account
  Profile                              >
  Email                                >
-----------------------------------------
Workspace
  Current workspace                    >
  Team settings                        >
-----------------------------------------
Chart display
  Font size                            >
  Line spacing                         >
  Chord display                        >
-----------------------------------------
  Sign out

 Songs     Setlists     Live    Settings
```
Illustrative layout; profile fields and exact preference placement pending. Use simple rows, subtle dividers, neutral white primary controls. Team settings appear only when appropriate to current workspace and capability. Account uses Clerk email OTP only; no password or social sign-in settings. Email change workflow is pending Clerk configuration review; do not implement an unverified local email change. Sign-out confirmation and offline cache handling require review.

## Personal chart preferences
Font size and line spacing adjustable; compact defaults in DESIGN_SYSTEM.md, including smaller sizes. Chord display supports standard chords and Nashville numbers. Personal capo remains available in viewer; exact default scope (global, song or arrangement) pending. Preview preferences on sample chart using the black background and approved chart colours. Changes must not affect other musicians, shared arrangements or live concert key. Exact ranges, persistence scope and reset behaviour are proposed and require review. Do not introduce a light theme or alternate accent palette without approval.

## Workspace and team settings
Use WORKSPACES.md for switching, team membership and invitation management. Admin capability controls and member management follow PERMISSIONS.md; default matrix remains provisional. Do not expose private preferences or notes to team administrators. Do not add Clerk Organizations. Team settings are scoped to selected team; personal workspace does not show team management controls.

## Offline and account states
Expose offline/download status where needed; exact download selection and cache management UI pending Q-13. Initial authentication and protected online actions require connectivity and valid Clerk session in Phase 2. Cached access follows approved local policy; never treat offline cache as online authorization. Sign out/account switch must not expose previous user's private cached data; exact retention and purge policy pending. No separate email delivery service. Phase 1 uses mock account/session and preference state; no real Clerk calls or backend.

## Acceptance
Verify preferences update chart preview and remain isolated across mock users; role-appropriate settings; workspace switch updates team controls; no password UI; sign-out mock returns to authentication; loading, denied, offline and error states; accessible controls on phone and iPad. Test long labels, landscape and keyboard focus. Do not implement unresolved policy as final or claim production authentication/security from mocks.

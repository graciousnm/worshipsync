# Authentication — WorshipSync

Requirements: WSP-01, WSP-05, AUTH-01–AUTH-05. Read ../REQUIREMENTS.md, ../TECH_STACK.md, ../FRONTEND.md, ../DESIGN_SYSTEM.md and ../PERMISSIONS.md.

## Approved scope
Clerk is the authentication provider. Email one-time passcode (OTP) is the only sign-in method. No passwords, password reset, social sign-in, SMS OTP or separate email delivery service. Clerk sends and verifies authentication codes and manages sessions. WorshipSync owns team membership, invitation codes, roles, permissions and application data; do not use Clerk Organizations.

## Screen wireframes
```text
WorshipSync
Email address
[ you@example.com             ]
[ Continue                   ]
```
The email and OTP screens use a shared, full-viewport centered layout with a maximum form width of 320px and 44px email/code controls. Display the approved solid #60A5FA waveform logo above the centered WorshipSync name. Use the shared dark black theme, off-white primary buttons and accessible input labels. The email screen contains only the email field, Continue button and verification-code helper text. The OTP screen uses six provisional code fields with paste support, mobile one-time-code autofill, automatic focus movement, backspace navigation and an off-white active-field border. Verification remains disabled until all six digits are entered. Phase 1 uses a provisional 30-second mock resend countdown; code length and resend timing follow Clerk configuration during Phase 2.

## User flow
1. Enter email and request a code. Show loading, delivery failure and retry states without revealing whether an account exists unnecessarily.
2. Enter the code. Handle invalid/expired codes, resend and change email. Respect provider rate limits; do not log codes.
3. Complete the provider-supported sign-up or sign-in flow. New users enter their full name, then choose Create Team, Join Team or Solo. Returning users open an authorized workspace; restoring the last workspace is proposed.
4. Preserve valid sessions across app restarts. Reauthenticate when required for protected online operations. Sign out must end the session and prevent another account from seeing private data.

## Phase 1
Simulate email entry, OTP request, verification, profile setup, new/returning user, invalid/expired code, resend, loading, error and session expiry with deterministic fictional fixtures. No real email, Clerk SDK, credentials, endpoints or network authentication. Mock identity changes clear previous user UI state. Mock access is not security. The development-only verification code is `123456`.

## Phase 2 (requires explicit approval)
Use approved Clerk Vue and Express integrations; verify current SDKs and provider-supported passwordless sign-up/sign-in flows. Map verified Clerk user IDs to local application users; do not use email as the authorization key. Verify authentication server-side on protected APIs and Socket.IO connections/events, enforce local workspace permissions and reject expired or unauthorized access. Keep server secrets out of frontend bundles, logs and fixtures. Do not cache authentication responses or tokens in service-worker chart caches. Configure email OTP only and disable other sign-in methods. Clerk handles code delivery and verification; do not implement custom OTP generation or storage.

## Offline
Initial sign-in and online session renewal require connectivity. Previously downloaded charts remain available under the approved local access policy; offline access is not a fresh authentication or permission check. Define account isolation, expiry, sign-out/cache retention and revoked membership behavior before production integration. Live synchronization requires connectivity.

## Acceptance
- New and returning mock users reach the correct destination; invalid codes do not grant access.
- Resend/change-email and error states work without real email delivery in Phase 1.
- Separate identities cannot see each other's private data in mock workflows.
- No password or social login UI; phone/iPad layouts follow design tokens.
- Phase 2: real OTP sign-in/sign-up, valid session restoration, expired session rejection, logout and server-side API/socket authorization are tested; no custom OTP service.

## Pending
Exact profile fields, Clerk session lifetime/configuration, account deletion, email change/recovery and offline cache access policy. Verify SDK compatibility and installed PWA behavior in Phase 2. No production integration until authorized.

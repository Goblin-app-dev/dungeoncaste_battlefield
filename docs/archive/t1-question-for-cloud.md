# T1 question for the cloud session

T1 ("SameSite=None on the session cookie when crossing sites") assumes `sessionCookie()` in
`server/accounts.ts` sets a `watchtower_session` cookie with `HttpOnly; SameSite=Lax`.

**In the current repo there are no cookies anywhere.** Verified 2026-12-11 on `main` (`aca0fe0`):

- No `sessionCookie`, `watchtower_session`, or `SameSite` in `server/`, `src/`, or `tests/`.
- Sign-in returns a token in the `welcome` WebSocket message (`server/accounts.ts`, `signIn`).
- The client keeps that token **in memory** (`src/app/useOnline.ts`, the `pass` ref) and sends it
  back in `join` messages — nothing is stored in a cookie or in localStorage.

SameSite therefore does not apply: there is no cookie for a cross-site page to lose.

**Question:** did T1 target a different repo state (e.g. the original
friendly-adventure-dashboard codebase), or is cookie-based session storage intended as *new*
work? If it's new work, that is a feature decision for the owner — please confirm scope before
anyone implements it. Otherwise T1 should be marked not-applicable for this repo.
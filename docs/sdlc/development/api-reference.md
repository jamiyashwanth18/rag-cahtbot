# API Reference

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start endpoints -->
| Method | Path | Handler | Source | Summary |
|---|---|---|---|---|
| POST | /auth/login | login | `backend/app/auth.py:130` | — |
| GET | /auth/me | me | `backend/app/auth.py:138` | — |
| GET | /health | health | `backend/app/main.py:88` | Liveness probe, and the only route here that is not a stub. |
<!-- sdlc:auto:end endpoints -->

<!-- sdlc:auto:start drift -->
**Designed but missing:**

- DELETE /documents/{id}
- GET /auth/callback
- GET /auth/login
- GET /conversations
- GET /conversations/{id}
- GET /documents
- POST /auth/logout
- POST /conversations
- POST /conversations/{id}/messages
- POST /documents
- POST /documents/{id}/reindex
- PUT /documents/{id}

**Code only:**

- POST /auth/login
<!-- sdlc:auto:end drift -->

<!-- sdlc:auto:start source -->
Generated from commit `8cddf1a`
<!-- sdlc:auto:end source -->

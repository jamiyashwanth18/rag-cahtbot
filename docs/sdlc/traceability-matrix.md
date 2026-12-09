# Traceability Matrix

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start legend -->
Built from recorded links, not written by a model: requirement key → plan item (`source_stable_key`) → development ticket (`stable_key`) → the ticket's test steps → the last live deployment that started after the work finished. **AC tests** counts the story's acceptance criteria that have a test case, and those whose test cases all passed in the latest finished E2E run. **Tests** counts the tests written for the story, and **Result** how many last passed, how many failed and when, as of this page's generation; the Documentation tab shows them live.
<!-- sdlc:auto:end legend -->

<!-- sdlc:auto:start matrix -->
| Requirement | Epic | Title | Plan items | Sprint | Design | Code | Commits | Ticket | Test step | Tests | Result | AC tests | Deployed |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| US-001 | EPIC-001 | Sign in with Microsoft Entra ID single sign-on | US-001, US-001-T1, US-001-T2, US-001-T3 | 1 | GET /auth/callback, GET /auth/login, GET /auth/me, api, auth, db, sessions, users, web | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-002 | EPIC-001 | End session on sign-out and expiry | US-002 | 1 | GET /auth/me, POST /auth/logout, api, auth, sessions, users | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-003 | EPIC-001 | Separate admin and regular-user permissions | US-003 | 1 | api, users, web | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-004 | EPIC-001 | Shared single corpus for all authenticated users | US-004 | 6 | api, db, documents, passages | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-005 | EPIC-002 | Upload documents to the knowledge base | US-005, US-005-T1, US-005-T2, US-005-T3, US-005-T4 | 2 | GET /documents, POST /documents, api, documents, filestore, queue, web | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-006 | EPIC-002 | View the document list and status | US-006 | 2 | GET /documents, api, db, documents, web | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-007 | EPIC-002 | Replace a document | US-007 | 2 | PUT /documents/{id}, api, db, documents, filestore, passages | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-008 | EPIC-002 | Delete a document | US-008 | 2 | DELETE /documents/{id}, api, db, documents, filestore, passages | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-009 | EPIC-002 | Trigger (re)indexing | US-009 | 3 | POST /documents/{id}/reindex, api, documents, queue, worker | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-010 | EPIC-003 | Extract text from supported file formats | US-010 | 2 | documents, worker | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-011 | EPIC-003 | Chunk and embed passages locally | US-011, US-011-T1, US-011-T2, US-011-T3 | 3 | documents, embedder, passages, queue, worker | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-012 | EPIC-003 | Store passages for vector search in PostgreSQL (pgvector) | US-012, US-012-T1, US-012-T2, US-012-T3 | 3 | api, db, documents, passages, worker | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-013 | EPIC-004 | Ask a question and get a document-grounded answer | US-013, US-013-T1, US-013-T2, US-013-T3 | 4 | POST /conversations, POST /conversations/{id}/messages, ai, api, conversations, db, messages, passages, web | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-014 | EPIC-004 | See source citations on answers | US-014 | 4 | api, citations, db, messages, web | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-015 | EPIC-004 | General-knowledge fallback with a clear indication | US-015 | 4 | ai, api, messages | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-016 | EPIC-004 | Hold a multi-turn conversation | US-016 | 4 | POST /conversations/{id}/messages, api, conversations, db, messages | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-017 | EPIC-005 | Save and revisit my conversations | US-017 | 5 | GET /conversations, GET /conversations/{id}, POST /conversations, api, citations, conversations, db, messages, web | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-018 | EPIC-005 | Keep chat history private per user | US-018 | 6 | GET /conversations, GET /conversations/{id}, api, conversations, db | — | — | not started | not run | 0 | No tests | 0/1 tested · 0/1 passing | — |
| US-019 | EPIC-006 | Keep data within North America | US-019 | 6 | ai, db, filestore | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-020 | EPIC-006 | Protect secrets and credentials | US-020 | 6 | api | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-021 | EPIC-006 | Restrict all access to authenticated staff | US-021, US-021-T1, US-021-T2, US-021-T3 | 6 | api, audit_logs, db, sessions, users | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
<!-- sdlc:auto:end matrix -->

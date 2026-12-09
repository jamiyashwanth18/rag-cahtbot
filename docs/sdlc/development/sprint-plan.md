# Sprint Plan

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start sprints -->
## Sprint 1: Sprint 1

EPIC-001 Employee Authentication & Access Control

Capacity: 30 points · Committed: 18

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-001 | Story | Sign in with Microsoft Entra ID single sign-on | 8 | integration-agent | — |
| ↳ US-001-T1 | Task | Implement OIDC login and callback endpoints | — | backend-agent | — |
| ↳ US-001-T2 | Task | Create users and sessions schema with session issuance | — | backend-agent | — |
| ↳ US-001-T3 | Task | Build frontend sign-in redirect and route guarding | — | frontend-agent | — |
| US-002 | Story | End session on sign-out and expiry | 5 | backend-agent | US-001 |
| US-003 | Story | Separate admin and regular-user permissions | 5 | backend-agent | US-001 |

## Sprint 2: Sprint 2

EPIC-002 Document Management (part 1 of 2)

Capacity: 30 points · Committed: 26

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-005 | Story | Upload documents to the knowledge base | 8 | backend-agent | US-003 |
| ↳ US-005-T1 | Task | Implement POST /documents endpoint with format validation | — | backend-agent | — |
| ↳ US-005-T2 | Task | Store uploaded source file in S3 | — | backend-agent | — |
| ↳ US-005-T3 | Task | Enqueue indexing job on Redis queue | — | backend-agent | — |
| ↳ US-005-T4 | Task | Build admin document upload UI | — | frontend-agent | — |
| US-006 | Story | View the document list and status | 5 | backend-agent | US-005 |
| US-007 | Story | Replace a document | 5 | backend-agent | US-005 |
| US-008 | Story | Delete a document | 3 | backend-agent | US-005 |
| US-010 | Story | Extract text from supported file formats | 5 | backend-agent | US-005 |

## Sprint 3: Sprint 3

EPIC-002 Document Management (part 2 of 2)

Capacity: 30 points · Committed: 19

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-009 | Story | Trigger (re)indexing | 3 | backend-agent | US-005, US-012 |
| US-011 | Story | Chunk and embed passages locally | 8 | backend-agent | US-010 |
| ↳ US-011-T1 | Task | Implement passage chunking logic in indexing worker | — | backend-agent | — |
| ↳ US-011-T2 | Task | Integrate local embedding model | — | backend-agent | — |
| ↳ US-011-T3 | Task | Orchestrate chunk and embed pipeline via job queue | — | backend-agent | — |
| US-012 | Story | Store passages for vector search in PostgreSQL (pgvector) | 8 | backend-agent | US-011 |
| ↳ US-012-T1 | Task | Add passages table and pgvector schema migration | — | backend-agent | — |
| ↳ US-012-T2 | Task | Persist passage embeddings and metadata on indexing completion | — | backend-agent | — |
| ↳ US-012-T3 | Task | Implement vector similarity search query | — | backend-agent | — |

## Sprint 4: Sprint 4

EPIC-004 Chat Question Answering with Retrieval

Capacity: 30 points · Committed: 23

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-013 | Story | Ask a question and get a document-grounded answer | 8 | backend-agent | US-012 |
| ↳ US-013-T1 | Task | Implement retrieval and prompt construction calling Azure OpenAI | — | backend-agent | — |
| ↳ US-013-T2 | Task | Implement streaming messages endpoint | — | backend-agent | — |
| ↳ US-013-T3 | Task | Build chat UI with streamed answer rendering | — | frontend-agent | — |
| US-014 | Story | See source citations on answers | 5 | backend-agent | US-013 |
| US-015 | Story | General-knowledge fallback with a clear indication | 5 | backend-agent | US-013 |
| US-016 | Story | Hold a multi-turn conversation | 5 | backend-agent | US-013 |

## Sprint 5: Sprint 5

EPIC-005 Chat History

Capacity: 30 points · Committed: 5

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-017 | Story | Save and revisit my conversations | 5 | backend-agent | US-013, US-014 |

## Sprint 6: Sprint 6

Non-functional requirements and validation

Capacity: 30 points · Committed: 18

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-004 | Story | Shared single corpus for all authenticated users | 2 | qa-agent | US-013 |
| US-018 | Story | Keep chat history private per user | 2 | security-agent | US-017 |
| US-019 | Story | Keep data within North America | 3 | devops-agent | US-005, US-012, US-013 |
| US-020 | Story | Protect secrets and credentials | 3 | security-agent | — |
| US-021 | Story | Restrict all access to authenticated staff | 8 | security-agent | US-001 |
| ↳ US-021-T1 | Task | Add authentication middleware enforcing valid session on all routes | — | backend-agent | — |
| ↳ US-021-T2 | Task | Add audit_logs schema | — | backend-agent | — |
| ↳ US-021-T3 | Task | Implement audit logging for auth and document-management actions | — | backend-agent | — |

## Unscheduled

_Nothing unscheduled._
<!-- sdlc:auto:end sprints -->

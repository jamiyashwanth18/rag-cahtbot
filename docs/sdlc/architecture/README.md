# Architecture

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Overview

### ARCH-TECH-001 · approved · source: architecture:technology-decisions:Frontend

React 19 chosen for the chat SPA over Vue 3 and Svelte.

Delivers the responsive, stateful chat UI with token-by-token streaming, clickable citations, and an admin document screen as a two-origin SPA. Stores the opaque session token client-side and sends it as a bearer header on every call.

### ARCH-TECH-002 · approved · source: architecture:technology-decisions:Backend

FastAPI 0.115 (Python) chosen for the RAG API over Django REST Framework and Flask.

Python offers the strongest document-parsing and AI client libraries plus hosts the local embedding model; FastAPI's async streaming pushes Azure OpenAI answers to the browser token-by-token at an expected tens-to-hundreds concurrent-user scale.

### ARCH-TECH-003 · approved · source: architecture:technology-decisions:Database

PostgreSQL 16 with pgvector chosen over MySQL and MongoDB.

One managed database holds users, sessions, document metadata, conversations, history, and — via the pgvector extension — passage embeddings, keeping relational data and search vectors together to simplify a NERC CIP review.

**Related:** ARCH-DATA-001

### ARCH-TECH-004 · approved · source: architecture:technology-decisions:Cloud

AWS chosen as the hosting cloud over Microsoft Azure and Google Cloud.

North American AWS regions let all stored data (S3, RDS, Redis/ElastiCache) be pinned to US/Canada for residency, with managed Postgres, object storage, and Fargate container hosting plus the access controls and logging needed to evidence NERC CIP expectations. Azure OpenAI itself remains the one exception, deployed in-region on Azure under enterprise data-handling terms.

**Related:** ARCH-DEPLOY-001

### ARCH-COMP-web · approved · source: architecture:components:web

Chat Web App — a responsive React 19 SPA for sign-in, streaming chat, citations, history, and admin document management.

Responsive browser UI for SSO sign-in, streaming chat with citations, per-user history, and the admin document-management screen. Stores the opaque session token and sends it as Authorization: Bearer on every call.

**Related:** ARCH-FLOW-001, ARCH-FLOW-003

### ARCH-COMP-api · approved · source: architecture:components:api

RAG API — the FastAPI 0.115 service handling auth, document CRUD, retrieval, generation, and audit logging.

OIDC sign-in/session handling, role enforcement, document CRUD, query embedding, pgvector retrieval, Azure OpenAI answer generation with streaming, conversation/history persistence, and audit logging.

**Related:** ARCH-FLOW-001, ARCH-FLOW-002, ARCH-FLOW-003, ARCH-API-001

### ARCH-COMP-worker · approved · source: architecture:components:worker

Indexing Worker — a Python RQ worker (same codebase as the API) that processes uploaded documents in the background.

Fetches uploaded files from S3, extracts text, chunks passages, generates embeddings with the local model, and writes passages/vectors to PostgreSQL. Handles reindex, replace, and delete cleanup.

**Related:** ARCH-FLOW-002

### ARCH-COMP-embedder · approved · source: architecture:components:embedder

Local Embedding Model — an in-process sentence-transformers model for passage and query vectors.

On-server sentence-embedding model that turns passage and query text into vectors. No document text leaves the organisation's infrastructure, supporting the data-residency goal.

**Related:** ARCH-FLOW-002, ARCH-FLOW-003

### ARCH-COMP-db · approved · source: architecture:components:db

PostgreSQL 16 with pgvector — the single relational store and vector search engine.

Holds users, documents, passages with vector embeddings, conversations, messages, citations, sessions, and audit logs. pgvector powers similarity search over passage embeddings.

**Related:** ARCH-DATA-001

### ARCH-COMP-queue · approved · source: architecture:components:queue

Job Queue — Redis 7 holding indexing/reindexing jobs.

Holds indexing/reindexing jobs so uploads and reindexes run in the background without blocking uploads or chat.

**Related:** ARCH-FLOW-002

### ARCH-COMP-filestore · approved · source: architecture:components:filestore

Document Storage — Amazon S3 as the durable, North American source-file store.

Durable North American object store for original uploaded source files, kept separate from the database.

**Related:** ARCH-FLOW-002

### ARCH-COMP-ai · approved · source: architecture:components:ai

Azure OpenAI — generates grounded, cited answers in a North American region.

Generates grounded, cited answers from retrieved passages and the conversation context, running in a North American region under enterprise data-handling terms.

**Related:** ARCH-FLOW-003

### ARCH-COMP-auth · approved · source: architecture:components:auth

Microsoft Entra ID — the organisation's OIDC identity provider.

Authenticates employees, supplies directory membership and role claims, and enforces no public sign-up.

**Related:** ARCH-FLOW-001

### ARCH-FLOW-001 · approved · source: architecture:critical-paths:Entra ID SSO sign-in to opaque session

Sign-in flow: Entra OIDC authentication maps directory/role claims to a server-side session and opaque bearer token.

Employee signs in via Entra OIDC. The API exchanges the code, verifies directory membership, maps the role claim to admin/regular, creates a server-side session, and returns an opaque token the SPA stores and sends as Bearer. Sign-out and deactivation revoke it.

**Related:** ARCH-COMP-auth, ARCH-COMP-api, ARCH-COMP-web

### ARCH-FLOW-002 · approved · source: architecture:critical-paths:Document upload and background indexing

Upload flow: admin-uploaded files are stored in S3, queued, and indexed asynchronously into pgvector.

Admin uploads a supported file. The API validates format, stores the source in S3, creates a document row as 'processing', and enqueues a Redis job. The worker extracts text, rejects files with no extractable text, chunks, embeds locally, and writes passage vectors to pgvector, then marks the document indexed.

**Related:** ARCH-COMP-api, ARCH-COMP-filestore, ARCH-COMP-queue, ARCH-COMP-worker, ARCH-COMP-embedder, ARCH-COMP-db

### ARCH-FLOW-003 · approved · source: architecture:critical-paths:Ask a question with retrieval and streaming

Query flow: queries are embedded, matched via pgvector, and answered by Azure OpenAI with streaming and citations or a flagged fallback.

Authenticated user sends a message in a conversation. The API embeds the query with the local model, runs pgvector similarity search over the shared corpus, builds a grounded prompt with prior turns, streams the Azure OpenAI answer, and persists the message with citations. When no passages match, it answers from general knowledge and flags it as not from documents.

**Related:** ARCH-COMP-api, ARCH-COMP-embedder, ARCH-COMP-db, ARCH-COMP-ai, ARCH-COMP-web

### ARCH-DATA-001 · approved · source: architecture:entities

Data model covering users, sessions, documents, passages, conversations, messages, citations, and audit logs.

users(id, entra_oid, email, display_name, role, is_active, created_at); sessions(id, user_id, token_hash, created_at, expires_at, revoked_at); documents(id, name, s3_key, format, status, failure_reason, version, uploaded_by, upload_date, updated_at); passages(id, document_id, chunk_index, section, content, embedding, created_at); conversations(id, user_id, title, created_at, updated_at); messages(id, conversation_id, role, content, from_documents, created_at); citations(id, message_id, document_id, passage_id, document_name, section); audit_logs(id, user_id, action, target_type, target_id, ip_address, created_at).

**Related:** ARCH-COMP-db

### ARCH-API-001 · approved · source: architecture:endpoints

REST API surface covering auth, document management, and conversations.

Auth: GET /auth/login (start OIDC sign-in, no public sign-up), GET /auth/callback (exchange code, verify membership/role, create session, return opaque token), POST /auth/logout (revoke session), GET /auth/me (profile/role, rejects expired/revoked/deactivated sessions). Documents: GET /documents (list with status), POST /documents (upload, store in S3, enqueue indexing, rejects unsupported/no-text files), PUT /documents/{id} (replace file, remove previous passages, re-index), DELETE /documents/{id} (remove S3 source and indexed passages), POST /documents/{id}/reindex (re-extract/chunk/embed). Conversations: GET /conversations (list own, private), POST /conversations (start new, no carried-over context), GET /conversations/{id} (owner-only read with messages/citations/general-knowledge flags), POST /conversations/{id}/messages (ask question, retrieval + streamed grounded answer with citations or flagged fallback).

**Related:** ARCH-COMP-api, ARCH-FLOW-001, ARCH-FLOW-002, ARCH-FLOW-003

### ARCH-DEPLOY-001 · approved · source: architecture:deployment-nodes

Deployment topology: AWS-hosted stack in US/Canada regions with Azure OpenAI and Entra ID as external North American SaaS dependencies.

Chat Web App: React 19 SPA static build on S3 static website + CloudFront. RAG API: FastAPI 0.115 container on AWS ECS Fargate (us/ca region). Indexing Worker: RQ worker container (same codebase) on AWS ECS Fargate (us/ca region). PostgreSQL + pgvector: Amazon RDS for PostgreSQL (us/ca region). Job Queue: Amazon ElastiCache for Redis / container (us/ca region). Document Storage: Amazon S3 bucket (us/ca region, encryption at rest). Azure OpenAI: Azure deployment in a North American region under enterprise data terms. Microsoft Entra ID: OIDC identity provider (SaaS).

**Related:** ARCH-TECH-004, ARCH-COMP-web, ARCH-COMP-api, ARCH-COMP-worker, ARCH-COMP-db, ARCH-COMP-queue, ARCH-COMP-filestore, ARCH-COMP-ai, ARCH-COMP-auth
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start building-blocks -->
## Building Block View

| ID | Name | Technology | Responsibility | Depends on |
|---|---|---|---|---|
| web | Chat Web App (SPA) | React 19 | Responsive browser UI for SSO sign-in, streaming chat with citations, per-user history, and the admin document-management screen. Stores the opaque session token and sends it as Authorization: Bearer on every call. | api |
| api | RAG API | FastAPI 0.115 (Python) | FastAPI service: OIDC sign-in/session handling, role enforcement, document CRUD, query embedding, pgvector retrieval, Azure OpenAI answer generation with streaming, conversation/history persistence, and audit logging. | db, queue, filestore, ai, auth |
| worker | Indexing Worker | Python (RQ worker on FastAPI codebase) | Background job consumer that fetches uploaded files from S3, extracts text, chunks passages, generates embeddings with the local model, and writes passages/vectors to PostgreSQL. Handles reindex, replace and delete cleanup. | db, queue, filestore, embedder |
| embedder | Local Embedding Model | sentence-transformers (local model, in-process) | On-server sentence-embedding model that turns passage and query text into vectors. No document text leaves the organisation's infrastructure. | — |
| db | PostgreSQL + pgvector | PostgreSQL 16 (pgvector extension) | Single relational store: users, documents, passages with vector embeddings, conversations, messages, citations, sessions and audit logs. pgvector powers similarity search. | — |
| queue | Job Queue | Redis 7 (redis:7-alpine) | Holds indexing/reindexing jobs so uploads and reindexes run in the background without blocking uploads or chat. | — |
| filestore | Document Storage | Amazon S3 | Durable North American object store for original uploaded source files, kept separate from the database. | — |
| ai | Azure OpenAI | Azure OpenAI (SaaS) | Generates grounded, cited answers from retrieved passages and the conversation context, running in a North American region under enterprise data-handling terms. | — |
| auth | Microsoft Entra ID | Microsoft Entra ID (OIDC) | Organisation SSO identity provider (OIDC). Authenticates employees, supplies directory membership and role claims, and enforces no public sign-up. | — |

```mermaid
graph TD
  c_web["Chat Web App (SPA)"]
  c_api["RAG API"]
  c_worker["Indexing Worker"]
  c_embedder["Local Embedding Model"]
  c_db["PostgreSQL + pgvector"]
  c_queue["Job Queue"]
  c_filestore["Document Storage"]
  c_ai["Azure OpenAI"]
  c_auth["Microsoft Entra ID"]
  c_web --> c_api
  c_api --> c_db
  c_api --> c_queue
  c_api --> c_filestore
  c_api --> c_ai
  c_api --> c_auth
  c_worker --> c_db
  c_worker --> c_queue
  c_worker --> c_filestore
  c_worker --> c_embedder
```
<!-- sdlc:auto:end building-blocks -->

<!-- sdlc:auto:start runtime -->
## Runtime View

### Entra ID SSO sign-in to opaque session

Employee signs in via Entra OIDC. The API exchanges the code, verifies directory membership, maps the role claim to admin/regular, creates a server-side session, and returns an opaque token the SPA stores and sends as Bearer. Sign-out and deactivation revoke it.

- **Components:** web, api, auth, db
- **Modules:** auth/oidc.py, auth/session.py, auth/roles.py, audit/logger.py
- **Key functions:** start_login(), handle_callback(code, state), create_session(user_id), revoke_session(token), get_current_user(bearer_token)

```mermaid
sequenceDiagram
  participant U as Browser (SPA)
  participant A as RAG API
  participant E as Entra ID
  participant D as PostgreSQL
  U->>A: GET /auth/login
  A-->>U: redirect to Entra authorize URL
  U->>E: authenticate
  E-->>U: redirect to callback with code
  U->>A: GET /auth/callback?code
  A->>E: exchange code for tokens
  E-->>A: id_token with directory and role claims
  A->>D: upsert user, create session row
  A-->>U: 200 opaque session token in body
  U->>A: subsequent calls with Authorization Bearer token
```

### Document upload and background indexing

Admin uploads a supported file. The API validates format, stores the source in S3, creates a document row as 'processing', and enqueues a Redis job. The worker extracts text, rejects files with no extractable text, chunks, embeds locally, and writes passage vectors to pgvector, then marks the document indexed.

- **Components:** web, api, filestore, queue, worker, embedder, db
- **Modules:** documents/upload.py, documents/validate.py, jobs/enqueue.py, worker/extract.py, worker/chunk.py, worker/embed.py, worker/index.py
- **Key functions:** validate_format(file), put_object(bucket, key, bytes), enqueue_index(document_id), extract_text(path, format), chunk_passages(text), embed_passages(chunks), store_passages(document_id, vectors)

```mermaid
sequenceDiagram
  participant Ad as Admin (SPA)
  participant A as RAG API
  participant S as S3
  participant Q as Redis Queue
  participant W as Indexing Worker
  participant D as PostgreSQL
  Ad->>A: POST /documents multipart file
  A->>A: validate supported format
  A->>S: put source object
  A->>D: insert document status processing
  A->>Q: enqueue index job
  A-->>Ad: 202 document queued
  W->>Q: dequeue job
  W->>S: get source object
  W->>W: extract text - if none mark failed
  W->>W: chunk and embed locally
  W->>D: store passages and embeddings
  W->>D: update document status indexed
```

### Ask a question with retrieval and streaming

Authenticated user sends a message in a conversation. The API embeds the query with the local model, runs pgvector similarity search over the shared corpus, builds a grounded prompt with prior turns, streams the Azure OpenAI answer, and persists the message with citations. When no passages match, it answers from general knowledge and flags it as not from documents.

- **Components:** web, api, embedder, db, ai
- **Modules:** chat/ask.py, chat/retrieve.py, chat/prompt.py, chat/stream.py, chat/persist.py
- **Key functions:** embed_query(text), search_passages(vector, top_k), build_prompt(history, passages), stream_answer(prompt), persist_message(conversation_id, answer, citations, from_documents)

```mermaid
sequenceDiagram
  participant U as User (SPA)
  participant A as RAG API
  participant Em as Local Embedder
  participant D as PostgreSQL
  participant O as Azure OpenAI
  U->>A: POST /conversations/{id}/messages question
  A->>Em: embed query text
  A->>D: pgvector similarity search over shared corpus
  D-->>A: top passages with source metadata
  A->>A: build grounded prompt with prior turns
  A->>O: generate answer streamed
  O-->>A: tokens
  A-->>U: stream tokens with citations or not-from-documents flag
  A->>D: persist message and citations
```
<!-- sdlc:auto:end runtime -->

<!-- sdlc:auto:start deployment-view -->
## Deployment View

| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| Chat Web App | React 19 SPA (static build) | S3 static website + CloudFront (SPA origin) | CDN edge cache | dev |
| RAG API | FastAPI 0.115 container | AWS ECS Fargate (us/ca region) | 1-2 tasks (tens-to-hundreds of users) | dev |
| Indexing Worker | RQ worker container (same codebase) | AWS ECS Fargate (us/ca region) | 1 task, scale on queue depth | dev |
| PostgreSQL + pgvector | PostgreSQL 16 with pgvector | Amazon RDS for PostgreSQL (us/ca region) | Single instance with automated backups | dev |
| Job Queue | Redis 7 (redis:7-alpine) | Amazon ElastiCache for Redis / container (us/ca region) | Single node | dev |
| Document Storage | Amazon S3 bucket | Amazon S3 (us/ca region, encryption at rest) | Managed | dev |
| Azure OpenAI | Azure OpenAI deployment | Azure (North American region, enterprise data terms) | Managed SaaS | dev |
| Microsoft Entra ID | OIDC identity provider | Microsoft Entra ID (SaaS) | Managed SaaS | dev |

| Source | Target | Protocol |
|---|---|---|
| Chat Web App | RAG API | HTTPS (Authorization: Bearer) |
| Chat Web App | Microsoft Entra ID | HTTPS (OIDC redirect) |
| RAG API | PostgreSQL + pgvector | TLS (PostgreSQL) |
| RAG API | Job Queue | TLS (Redis) |
| RAG API | Document Storage | HTTPS (S3 API) |
| RAG API | Azure OpenAI | HTTPS |
| RAG API | Microsoft Entra ID | HTTPS (OIDC token exchange) |
| Indexing Worker | Job Queue | TLS (Redis) |
| Indexing Worker | Document Storage | HTTPS (S3 API) |
| Indexing Worker | PostgreSQL + pgvector | TLS (PostgreSQL) |

```mermaid
graph LR
  n_Chat_Web_App["Chat Web App<br/>React 19 SPA (static build)"]
  n_RAG_API["RAG API<br/>FastAPI 0.115 container"]
  n_Indexing_Worker["Indexing Worker<br/>RQ worker container (same codebase)"]
  n_PostgreSQL___pgvector["PostgreSQL + pgvector<br/>PostgreSQL 16 with pgvector"]
  n_Job_Queue["Job Queue<br/>Redis 7 (redis:7-alpine)"]
  n_Document_Storage["Document Storage<br/>Amazon S3 bucket"]
  n_Azure_OpenAI["Azure OpenAI<br/>Azure OpenAI deployment"]
  n_Microsoft_Entra_ID["Microsoft Entra ID<br/>OIDC identity provider"]
  n_Chat_Web_App -->|"HTTPS (Authorization: Bearer)"| n_RAG_API
  n_Chat_Web_App -->|"HTTPS (OIDC redirect)"| n_Microsoft_Entra_ID
  n_RAG_API -->|"TLS (PostgreSQL)"| n_PostgreSQL___pgvector
  n_RAG_API -->|"TLS (Redis)"| n_Job_Queue
  n_RAG_API -->|"HTTPS (S3 API)"| n_Document_Storage
  n_RAG_API -->|"HTTPS"| n_Azure_OpenAI
  n_RAG_API -->|"HTTPS (OIDC token exchange)"| n_Microsoft_Entra_ID
  n_Indexing_Worker -->|"TLS (Redis)"| n_Job_Queue
  n_Indexing_Worker -->|"HTTPS (S3 API)"| n_Document_Storage
  n_Indexing_Worker -->|"TLS (PostgreSQL)"| n_PostgreSQL___pgvector
```
<!-- sdlc:auto:end deployment-view -->

<!-- sdlc:auto:start decisions -->
## Architecture Decisions

| Layer | Choice | ADR |
|---|---|---|
| Frontend | React 19 | [ADR-0001](adr/frontend.md) |
| Backend | FastAPI 0.115 | [ADR-0002](adr/backend.md) |
| Database | PostgreSQL 16 | [ADR-0003](adr/database.md) |
| Cloud | AWS | [ADR-0004](adr/cloud.md) |
<!-- sdlc:auto:end decisions -->

<!-- sdlc:auto:start links -->
## Related Documents

- [Data Model](data-model.md)
- [API Specification](api/openapi.yaml)
- [Architecture Decision Records](adr/README.md)
<!-- sdlc:auto:end links -->

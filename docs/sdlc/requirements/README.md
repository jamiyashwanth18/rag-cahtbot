# Product Requirements

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Summary

### REQ-TECHSTACK · approved · source: requirements:technology_stack

Product owner approved a fixed technology stack: FastAPI backend, AWS cloud, PostgreSQL 16 database, React 19 frontend. Design must use exactly these, no substitutions.

Backend: FastAPI 0.115 — core of the product is RAG orchestration (parse PDFs/Word/Markdown, chunk, embed, retrieve, call Azure OpenAI); Python has the strongest document-parsing/AI libraries and FastAPI's async streaming supports token-by-token answers; comfortably handles tens-to-hundreds of users. Cloud: AWS — multiple North American regions allow pinning documents, database and embeddings to US/Canada for data-residency, and provides access controls/logging/network isolation to evidence NERC CIP expectations; hosts managed Postgres, object storage and containers in one accredited environment. Database: PostgreSQL 16 — single database holds user accounts, chat history, document metadata and (via pgvector) embeddings, simplifying security review for NERC CIP; handles a few thousand documents easily. Frontend: React 19 — responsive chat web app with streaming answers, clickable citations, scrollable chat history, and an admin upload/manage screen; no native mobile requirement.

### REQ-SERVICES · approved · source: requirements:services

Product owner approved the runtime services: Azure OpenAI for generation, pgvector for vector storage, a local embedding model, Amazon S3 for files, Redis as a job queue, and Microsoft Entra ID for SSO.

AI provider: Azure OpenAI (SaaS; env AZURE_OPENAI_API_KEY, AZURE_OPENAI_ENDPOINT, OPENAI_API_VERSION) — generates answers; chosen so it can run in a North American region under enterprise data-handling terms, keeping grounding text in-region for NERC CIP posture. Vector store: pgvector inside PostgreSQL — keeps embeddings in the existing database, no extra store to secure/keep in-region, fast enough for a few thousand documents. Embeddings: local model on the server — keeps all document content inside North American infrastructure, avoids a second external vendor; note the input suggests Azure OpenAI's embedding model as a possible swap if a single managed service is preferred. File storage: Amazon S3 (SaaS; env AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_REGION, S3_BUCKET) — durable storage of original uploads in a North American region, separate from the database. Queue: Redis (container redis:7-alpine) — background job queue for parsing/chunking/embedding so uploads/reindexing don't block chat or uploads for other users. Auth: Microsoft Entra ID (custom OIDC; env OIDC_CLIENT_ID, OIDC_CLIENT_SECRET, OIDC_ISSUER_URL, OIDC_REDIRECT_URI) — internal-employee-only SSO with admin-vs-user role distinction, natural fit alongside Azure OpenAI. Full API key list: AWS_ACCESS_KEY_ID, AWS_REGION, AWS_SECRET_ACCESS_KEY, AZURE_OPENAI_API_KEY, AZURE_OPENAI_ENDPOINT, OIDC_CLIENT_ID, OIDC_CLIENT_SECRET, OIDC_ISSUER_URL, OIDC_REDIRECT_URI, OPENAI_API_VERSION, REDIS_URL, S3_BUCKET — all must be held as protected secrets, e.g. AZURE_OPENAI_API_KEY=<azure-openai-api-key>, never in plain text.

**Related:** NFR-005, NFR-006

### REQ-SCOPE · approved · source: requirements:scope

Delivery scope is lightweight, v1: manual document upload, extraction/chunking/indexing, retrieval-grounded chat with citations, multi-turn conversations, per-user saved history, and Entra ID SSO. Operational energy systems and automated connectors are explicitly excluded.

In scope: manual document upload; text extraction and passage chunking; indexing into a searchable knowledge base; natural-language chat Q&A with retrieval; source citations (document name/section); general-knowledge fallback with 'not from your documents' indication; multi-turn conversations; per-user saved chat history; authenticated employee sign-in; Azure OpenAI for generation; local server-side embedding model; pgvector search in PostgreSQL; Amazon S3 storage; supported formats PDF, Word, plain text, Markdown; Microsoft Entra ID SSO. Out of scope: automated sync/connectors to SharePoint, Confluence or other repositories; integration with operational/grid systems (SCADA, MDM, GIS, billing) or any live meter/consumption data — the chatbot is document Q&A only and does not touch operational systems; native mobile/desktop apps or offline field use — web-responsive only. Domain-skill topics to confirm with the human: the system is confirmed customer- and operations-adjacent only as a staff document Q&A tool, not a customer-facing billing/usage portal and not an operational/SCADA system — please confirm this framing is correct; no meter-data volumes, MDM/billing/GIS integration, field workforce mobile/offline use, outage notifications, or regulator reporting are built, per the explicit out-of-scope list — confirm none of these are expected in this delivery.

**Related:** REQ-FEAT-SIGNIN, REQ-FEAT-CHAT, REQ-FEAT-HISTORY, REQ-FEAT-DOCMGMT, REQ-FEAT-INDEXING

### REQ-FEAT-SIGNIN · approved · source: requirements:functional:Sign-in & access

Employees authenticate only via Microsoft Entra ID SSO; no public sign-up. Admin and regular-user roles are distinguished, and all authenticated users share one knowledge corpus.

NERC CIP: electronic access control (CIP-004/005-style) — to confirm as applicable. Single sign-on with Microsoft Entra ID: employees sign in via organisation SSO and land on the chat interface; no public sign-up exists; failed authentication or non-directory membership denies access. Admin and regular-user roles: admins manage documents, regular users only chat and view their own history; regular users see no document-management controls and any attempted document action is refused; admins reach both chat and document-management areas. Shared knowledge base: all authenticated users query one shared corpus with no per-role or per-department restriction; two users asking the same question retrieve from the same document set.

**Related:** NFR-001, NFR-002, NFR-007

### REQ-FEAT-CHAT · approved · source: requirements:functional:Chatting with the bot

Employees ask natural-language questions; the system retrieves passages and uses Azure OpenAI to generate cited, document-grounded answers, with a clearly marked general-knowledge fallback and multi-turn support.

Ask a document-grounded question: retrieves relevant passages and generates an answer via Azure OpenAI that prefers uploaded-document content over general knowledge. Source citations: answers show the source document name and section/location; when multiple documents contribute, each is cited. General-knowledge fallback indicator: when no relevant passages exist, the bot may answer from general knowledge, clearly marked as not from the documents, with no citations shown. Multi-turn conversations: earlier turns inform retrieval/answering within a conversation; a new conversation does not carry over prior context.

**Related:** NFR-006, NFR-008

### REQ-FEAT-HISTORY · approved · source: requirements:functional:Chat history

Each user's conversations are saved and can be revisited, preserving the original answers and their citations or general-knowledge indication.

Save and revisit conversations: each user's conversations are saved; reopening a conversation shows prior questions/answers with their original source citations or general-knowledge indication intact.

**Related:** NFR-004

### REQ-FEAT-DOCMGMT · approved · source: requirements:functional:Managing documents

Admins upload, list, replace, delete and trigger reindexing of documents (PDF, Word, text, Markdown); source files are stored in S3 and status is tracked through the indexing pipeline.

Upload documents: admin uploads a supported file; source stored in S3 and queued for extraction/indexing; unsupported formats or scanned images with no extractable text are rejected with an explanatory message (no OCR support in this version). Document list and status: admins see each document's name, upload date and status (processing/indexed/failed); failed documents show that status so the admin can replace or retry. Replace a document: new supported file stored, previous passages removed, new content extracted and re-indexed; subsequent answers cite the updated version. Delete a document: removes source file and all indexed passages; deleted content is no longer retrieved or cited. Trigger reindexing: admin can force re-extraction/re-chunking/re-embedding of a document or the corpus to recover from failure or apply updated processing; status reflects in-progress then indexed on success.

**Related:** NFR-006, NFR-007

### REQ-FEAT-INDEXING · approved · source: requirements:functional:Document indexing

Uploaded files are extracted, chunked, embedded locally on the server, and stored with metadata in PostgreSQL/pgvector for semantic retrieval at query time.

Extract text from files: machine-readable text is extracted from PDF, Word, plain text and Markdown; files with no extractable text (e.g. scanned images) are marked failed with a reason, since OCR is unsupported. Chunk and embed passages locally: extracted text is split into passages and embedded using the server's local embedding model; no document text goes to an external embedding service. Store passages for vector search: each passage, its embedding and source metadata (document name, section/location) are stored in PostgreSQL via pgvector and the document is marked indexed; at query time the question is embedded and vector search returns the most semantically similar passages.

**Related:** NFR-005, NFR-008

### NFR-001 · approved · source: requirements:NFR-001

Sessions expire after inactivity and sign-out ends access; deactivated Entra ID accounts lose access immediately.

NERC CIP: electronic access control / session management — to confirm applicability. A signed-in user's session expires after the configured inactivity period; signing out ends the session, requiring re-authentication via SSO. When an account is deactivated in Entra ID, any further use or sign-in attempt is denied.

**Related:** REQ-FEAT-SIGNIN

### NFR-002 · approved · source: requirements:NFR-002

Every request for chat, history or documents requires authentication; nothing is available to unauthenticated users.

NERC CIP: electronic access control — to confirm applicability. All requests for chat, history, or document content are rejected unless the user has signed in via single sign-on.

**Related:** REQ-FEAT-SIGNIN

### NFR-003 · approved · source: requirements:NFR-003

API keys and secrets (e.g. Azure OpenAI key) are held as protected secrets, never surfaced in UI/logs/responses, and never stored in plain text.

NERC CIP: cyber security / credential management — to confirm applicability. Secrets such as AZURE_OPENAI_API_KEY (placeholder: <azure-openai-api-key>) must never appear in the UI, logs, or chat responses, and no stored credential or secret may be kept in plain text.

**Related:** REQ-SERVICES

### NFR-004 · approved · source: requirements:NFR-004

Chat history is private per user; no staff member can see another user's saved conversations.

Data-protection expectation for consumption/behavioural-style data — to confirm applicability, though this concerns chat history rather than consumption data. Each user sees only conversations they created.

**Related:** REQ-FEAT-HISTORY

### NFR-005 · approved · source: requirements:NFR-005

Document text is embedded only via the on-server local embedding model; no document text is sent to an external embedding service.

NERC CIP / critical-infrastructure data-handling expectation — to confirm applicability. Embedding happens on the organisation's own server; document text never leaves to an external embedding vendor.

**Related:** REQ-FEAT-INDEXING, REQ-SERVICES

### NFR-006 · approved · source: requirements:NFR-006

All storage and processing (S3, PostgreSQL, Azure OpenAI) must be in North American regions, configurable and reviewable.

NERC CIP / energy-regulator data-residency expectations — to confirm applicability. Target: North American regions for S3, PostgreSQL and Azure OpenAI; configuration must be reviewable to confirm this residency.

**Related:** REQ-TECHSTACK, REQ-SERVICES

### NFR-007 · approved · source: requirements:NFR-007

Authentication events and document-management actions are logged so access to the knowledge base can be reviewed.

NERC CIP: security-monitoring / audit controls — explicitly stated in the requirement itself. Authentication events and document-management actions (upload, replace, delete, reindex) are recorded for review.

**Related:** REQ-FEAT-SIGNIN, REQ-FEAT-DOCMGMT

### NFR-008 · approved · source: requirements:NFR-008

System supports tens-to-hundreds of users and up to a few thousand documents, with vector search returning relevant passages without manual per-document tuning.

Typical energy-sector non-functional expectation of high-volume data handling — to confirm applicability; note this corpus-scale target concerns document count, not meter/consumption time-series data, which is explicitly out of scope. Target: up to a few thousand documents, tens-to-hundreds of users.

**Related:** REQ-FEAT-CHAT, REQ-FEAT-INDEXING

### NFR-009 · approved · source: requirements:NFR-009

Delivered only as a responsive browser web app; no native mobile/desktop app and no offline field use.

Domain topic to probe: field workforce mobile/offline needs — explicitly out of scope per this requirement and the scope section; confirm no offline/field use is expected in this delivery.

**Related:** REQ-TECHSTACK, REQ-SCOPE
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start summary -->
**Requirements version:** v1  
**Delivery scope:** lightweight  
**Approved:** 2026-12-09

**Capabilities in scope:** Manual document upload, Text extraction and passage chunking from uploaded files, Indexing of passages into the searchable knowledge base, Natural-language chat question answering with retrieval, Source citations on answers (document name/section), General-knowledge fallback with a clear 'not from your documents' indication, Multi-turn conversations, Per-user saved chat history, Authenticated employee sign-in, Azure OpenAI for answer generation, Local embedding model running on the server, Vector search stored in PostgreSQL (pgvector), Amazon S3 storage for uploaded documents, Supported upload formats: PDF, Word, plain text, Markdown, Microsoft Entra ID single sign-on

**Approved technology stack:**

| Layer | Choice | Rationale |
|---|---|---|
| backend | FastAPI | The core of this product is RAG orchestration: parse uploaded PDFs/Word/Markdown, chunk and embed them, retrieve passages, and call Azure OpenAI to generate cited answers. That work lives in Python, where the document-parsing and AI client libraries are strongest, and FastAPI's async streaming lets the bot push answers to the browser token-by-token. At tens-to-hundreds of users this is comfortably within its capacity. |
| cloud | AWS | AWS has multiple North American regions, letting you pin all stored data (documents, database, embeddings) to US/Canada to satisfy your data-residency requirement, and it provides the access controls, logging and network isolation you will need to evidence NERC CIP expectations. It runs managed Postgres, object storage and container hosting for the whole stack in one accredited environment. |
| database | PostgreSQL | One database can hold everything this product stores: user accounts, per-user saved chat history, document metadata, and -- via the pgvector extension -- the document embeddings used for retrieval. Keeping relational data and the search vectors in the same managed Postgres keeps the system simple to run and to secure for NERC CIP review, and a few thousand documents is well within what Postgres handles. |
| frontend | React | Your product is a responsive chat web app for internal staff: a live conversation that streams answers as they are generated, shows clickable source citations next to each reply, lets users scroll back through saved chat history, and gives admins an upload-and-manage screen. React handles this kind of interactive, stateful interface well and is the right fit for a browser-only tool with no native mobile requirement. |
<!-- sdlc:auto:end summary -->

<!-- sdlc:auto:start epics -->
## EPIC-001: Employee Authentication & Access Control

Access to the internal RAG chatbot is limited to the organisation's own employees, who sign in through Microsoft Entra ID single sign-on. There is no public sign-up. The application distinguishes two roles: regular users who can only chat, and admins who additionally manage documents. All authenticated users share a single knowledge corpus with no per-role or per-department document restriction. Sign-in and session security are stated as checkable outcomes.

### US-001: Sign in with Microsoft Entra ID single sign-on

**Priority:** critical

> As a back-office employee, I want to sign in to the chatbot using my organisation's Microsoft Entra ID account, so that I can access the knowledge base without creating a separate account.

| ID | Given | When | Then |
|---|---|---|---|
| AC-001 | I am an employee with a valid Entra ID account and I open the application while not signed in | I choose to sign in and complete the Entra ID single sign-on flow successfully | I am authenticated and taken to the chat interface as a signed-in user |
| AC-002 | I am on the application | I look for a way to create a new account or register | no public sign-up option is offered; the only way in is organisation single sign-on |
| AC-003 | a person whose Entra ID authentication fails or who is not a member of the organisation directory | they attempt to sign in | access is denied and they are not taken to the chat interface |

### US-002: End session on sign-out and expiry

**Priority:** high

> As a signed-in employee, I want my session to end when I sign out and to expire after inactivity, so that my access cannot be reused by someone else on a shared or unattended device.

| ID | Given | When | Then |
|---|---|---|---|
| AC-004 | I am signed in | I sign out | my session is ended and I must authenticate again via single sign-on to use the application |
| AC-005 | I am signed in and leave the application idle beyond the configured session lifetime | I return and attempt to send a message or open my history | my expired session is rejected and I am prompted to sign in again |
| AC-006 | my account is deactivated in the organisation's Entra ID directory | I attempt to continue using the application or sign in again | access is denied |

### US-003: Separate admin and regular-user permissions

**Priority:** high

> As a system owner, I want document-management actions restricted to admins while regular users can only chat, so that only authorised staff can change the shared knowledge base.

| ID | Given | When | Then |
|---|---|---|---|
| AC-007 | I am signed in as a regular user | I view the application | I can access the chat interface and my own history but see no document upload, replace, delete or reindex controls |
| AC-008 | I am signed in as a regular user | I attempt a document-management action by any means | the action is refused because I lack admin permission |
| AC-009 | I am signed in as an admin | I open the application | I can access both the chat interface and the document-management area |

### US-004: Shared single corpus for all authenticated users

**Priority:** medium

> As a back-office employee, I want to query the full shared knowledge base like any other authenticated user, so that everyone gets consistent answers from the same documents.

| ID | Given | When | Then |
|---|---|---|---|
| AC-010 | documents have been indexed into the knowledge base | any authenticated user asks a question | retrieval considers the entire shared corpus with no per-role or per-department document restriction |
| AC-011 | two different authenticated regular users ask the same question | the answers are generated | both users are able to retrieve from the same set of documents |

## EPIC-002: Document Management

Admins manually upload, view, replace and delete the text-based documents that make up the knowledge base, and can trigger (re)indexing. Supported upload formats are PDF, Word (.docx), plain text and Markdown; scanned-image OCR is not supported in this version. Uploaded source files are stored in Amazon S3. Assumption to confirm: document management is restricted to the admin role; regular users cannot manage documents. Assumption: storage region is selected to keep uploaded documents in North America for data-residency.

### US-005: Upload documents to the knowledge base

**Priority:** critical

> As a admin, I want to upload text-based documents into the knowledge base, so that their content becomes searchable for staff questions.

| ID | Given | When | Then |
|---|---|---|---|
| AC-012 | I am signed in as an admin | I upload a PDF, Word (.docx), plain text or Markdown file | the file is accepted, its source copy is stored in Amazon S3, and it is queued for text extraction and indexing |
| AC-013 | I am signed in as an admin | I attempt to upload a file in an unsupported format or a scanned-image document with no extractable text | the upload is rejected with a message explaining supported formats and that scanned-image OCR is not supported in this version |
| AC-014 | an upload has been accepted | I view the document list | the new document appears with its name and current processing status |

### US-006: View the document list and status

**Priority:** high

> As a admin, I want to see all documents in the knowledge base and their indexing status, so that I know what content is available and whether processing succeeded.

| ID | Given | When | Then |
|---|---|---|---|
| AC-015 | documents have been uploaded | I open the document-management area | I see each document's name, upload date and processing status (e.g. processing, indexed, or failed) |
| AC-016 | a document failed text extraction or indexing | I view it in the list | its failed status is shown so I can replace it or retry indexing |

### US-007: Replace a document

**Priority:** medium

> As a admin, I want to replace an existing document with an updated version, so that the knowledge base reflects the current policy or regulation.

| ID | Given | When | Then |
|---|---|---|---|
| AC-017 | a document is already indexed | I replace it with a new supported file | the new source file is stored, the previous passages are removed, and the new content is extracted and re-indexed |
| AC-018 | I have replaced a document | a user next asks a question answered by that content | citations and retrieved passages come from the updated version, not the old one |

### US-008: Delete a document

**Priority:** high

> As a admin, I want to delete a document from the knowledge base, so that outdated or incorrect content is no longer used in answers.

| ID | Given | When | Then |
|---|---|---|---|
| AC-019 | a document is indexed | I delete it | its source file and all its indexed passages are removed from the knowledge base |
| AC-020 | I have deleted a document | users subsequently ask questions | the deleted document's passages are no longer retrieved or cited |

### US-009: Trigger (re)indexing

**Priority:** medium

> As a admin, I want to trigger (re)indexing of a document or the corpus, so that I can recover from a failed index or apply updated processing.

| ID | Given | When | Then |
|---|---|---|---|
| AC-021 | a document shows a failed or outdated index status | I trigger reindexing for it | its text is re-extracted, re-chunked and re-embedded, and its status updates to indexed on success |
| AC-022 | reindexing is in progress for a document | I view the document list | its status reflects that processing is underway |

## EPIC-003: Document Processing & Indexing

Uploaded files are turned into a searchable knowledge base: text is extracted from supported formats, split into passages (chunks), embedded with a local embedding model running on the server, and stored for vector search in PostgreSQL using pgvector. This supports a single organisation with up to a few thousand documents.

### US-010: Extract text from supported file formats

**Priority:** critical

> As a system, I want to extract machine-readable text from uploaded PDF, Word, plain text and Markdown files, so that document content can be indexed and searched.

| ID | Given | When | Then |
|---|---|---|---|
| AC-023 | an admin uploads a supported file containing selectable text | processing runs | the text content is extracted ready for chunking |
| AC-024 | an uploaded file contains no extractable text (e.g. a scanned image) | extraction runs | the document is marked failed with a reason indicating no extractable text, since OCR is not supported in this version |

### US-011: Chunk and embed passages locally

**Priority:** critical

> As a system, I want to split extracted text into passages and generate embeddings using a local embedding model on the server, so that relevant passages can be found by semantic search.

| ID | Given | When | Then |
|---|---|---|---|
| AC-025 | text has been extracted from a document | processing continues | the text is split into passages and each passage is embedded using the server's local embedding model |
| AC-026 | embeddings are generated | the process completes | no document text is sent to an external embedding service, keeping embedding on the server |

### US-012: Store passages for vector search in PostgreSQL (pgvector)

**Priority:** critical

> As a system, I want to store passage embeddings and metadata in PostgreSQL using pgvector, so that questions can be matched to the most relevant passages.

| ID | Given | When | Then |
|---|---|---|---|
| AC-027 | passages have been embedded | indexing completes | each passage, its embedding and its source metadata (document name and section/location) are stored in PostgreSQL via pgvector and the document is marked indexed |
| AC-028 | a user question is embedded at query time | vector search runs against pgvector | the most semantically similar passages are returned for use in answering |
| AC-029 | a corpus of up to a few thousand documents is indexed | users query the knowledge base | vector search returns relevant passages without manual per-document configuration |

## EPIC-004: Chat Question Answering with Retrieval

Authenticated employees ask questions in natural language and the system retrieves relevant passages and generates an answer with Azure OpenAI (preferred for North American data-residency). Answers prefer the uploaded documents and cite their sources (document name/section). When the documents do not contain an answer, the bot may fall back to the LLM's general knowledge and must clearly indicate that the answer did not come from the uploaded documents. Conversations are multi-turn. Assumption to confirm: Azure OpenAI is used and requires an API key such as <azure-openai-api-key>.

### US-013: Ask a question and get a document-grounded answer

**Priority:** critical

> As a authenticated employee, I want to ask a question in natural language and get an answer grounded in the uploaded documents, so that I can quickly find information in company policies and regulations.

| ID | Given | When | Then |
|---|---|---|---|
| AC-030 | the knowledge base contains documents relevant to my question | I send my question in the chat | the system retrieves relevant passages and Azure OpenAI generates an answer grounded in those passages |
| AC-031 | relevant passages are found | the answer is produced | the answer prefers the content of the uploaded documents over the model's general knowledge |

### US-014: See source citations on answers

**Priority:** high

> As a authenticated employee, I want answers from documents to show which document and section they came from, so that I can verify and refer back to the source.

| ID | Given | When | Then |
|---|---|---|---|
| AC-032 | an answer is generated from uploaded documents | the answer is shown | it includes citations identifying the source document name and section/location |
| AC-033 | an answer draws on more than one document | the answer is shown | each contributing source is cited |

### US-015: General-knowledge fallback with a clear indication

**Priority:** high

> As a authenticated employee, I want the bot to fall back to general knowledge when the documents have no answer, and to tell me when it does, so that I am not misled into thinking a general answer came from company documents.

| ID | Given | When | Then |
|---|---|---|---|
| AC-034 | the knowledge base does not contain relevant passages for my question | the bot answers from the LLM's general knowledge | the answer is clearly marked as not coming from the uploaded documents |
| AC-035 | an answer comes from general knowledge | it is displayed | it shows no document citations, consistent with its 'not from your documents' indication |

### US-016: Hold a multi-turn conversation

**Priority:** medium

> As a authenticated employee, I want to ask follow-up questions in the same conversation, so that I can refine my query without repeating context.

| ID | Given | When | Then |
|---|---|---|---|
| AC-036 | I have asked a question and received an answer | I ask a follow-up that depends on earlier context in the same conversation | the bot uses the prior turns of the conversation when retrieving and answering |
| AC-037 | I am in a conversation | I start a new conversation | the new conversation does not carry over context from the previous one |

## EPIC-005: Chat History

Each user's conversations are saved so they can revisit past questions and answers. History is per user and visible only to the user who created it.

### US-017: Save and revisit my conversations

**Priority:** medium

> As a authenticated employee, I want my conversations saved so I can return to past questions and answers, so that I can reuse earlier results without asking again.

| ID | Given | When | Then |
|---|---|---|---|
| AC-038 | I have had one or more conversations | I open my chat history | I see my past conversations and can open one to view its questions and answers |
| AC-039 | I reopen a saved conversation | it is displayed | the previously shown answers and their source citations (or general-knowledge indication) are preserved |

### US-018: Keep chat history private per user

**Priority:** high

> As a authenticated employee, I want only my own conversations visible to me, so that my queries are not exposed to other staff.

| ID | Given | When | Then |
|---|---|---|---|
| AC-040 | another user has their own conversations | I open my chat history | I see only conversations I created, not those of other users |

## EPIC-006: Security, Data Residency & Compliance

The system is built to respect North American data-residency and NERC CIP critical-infrastructure security expectations. Credentials and secrets (such as the Azure OpenAI API key) are handled safely, access is authenticated, and data is kept within North America. This is an internal tool with no payment/billing functionality and no integration with operational systems or live meter data. Assumptions to confirm: Azure OpenAI and S3 regions are chosen to keep data in North America; passwords/secrets are never stored in plain text.

### US-019: Keep data within North America

**Priority:** high

> As a compliance owner, I want uploaded documents, embeddings and LLM processing to stay within North America, so that the system meets North American data-residency expectations.

| ID | Given | When | Then |
|---|---|---|---|
| AC-041 | the system is configured for North American residency | documents are stored and answers are generated | document storage (S3), vector storage (PostgreSQL) and the Azure OpenAI service used are located in North American regions |
| AC-042 | an administrator reviews the service configuration | they check where data and processing reside | the configuration confirms North American regions, consistent with the Azure-OpenAI-preferred-for-residency assumption |

### US-020: Protect secrets and credentials

**Priority:** high

> As a system owner, I want API keys and secrets stored safely and never exposed, so that external service access cannot be abused, in line with NERC CIP expectations.

| ID | Given | When | Then |
|---|---|---|---|
| AC-043 | the system needs an Azure OpenAI API key such as <azure-openai-api-key> | the system is configured | the key is held as a protected secret and is not displayed in the UI, logs or chat responses |
| AC-044 | any stored credential or secret | it is persisted | it is not stored in plain text |

### US-021: Restrict all access to authenticated staff

**Priority:** critical

> As a compliance owner, I want every part of the application to require authentication, so that no document content or answer is available to unauthenticated users.

| ID | Given | When | Then |
|---|---|---|---|
| AC-045 | an unauthenticated request for chat, history or documents | it reaches the system | it is rejected and access is denied until the user signs in via single sign-on |
| AC-046 | security monitoring is expected under NERC CIP | authentication and document-management actions occur | they are recorded so access to the knowledge base can be reviewed |
<!-- sdlc:auto:end epics -->

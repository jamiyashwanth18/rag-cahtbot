# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Restrict chatbot access to employees via Microsoft Entra ID SSO, distinguish admin vs regular-user roles, and share one knowledge corpus across all authenticated users.

No public sign-up; sign-in and session security are stated as checkable outcomes. Regular users chat only; admins additionally manage documents. All authenticated users query the same shared corpus with no per-role/department restriction.

**Related:** US-001, US-002, US-003, US-004

### EPIC-002 · approved · source: planning:EPIC-002

Admins manually manage the document corpus: upload, list/status, replace, delete, and trigger (re)indexing for supported text-based formats.

Supported formats: PDF, Word (.docx), plain text, Markdown; scanned-image OCR unsupported in this version. Source files stored in Amazon S3. Assumptions to confirm: document management restricted to admin role only; storage region selected to keep documents in North America.

**Related:** US-005, US-006, US-007, US-008, US-009

### EPIC-003 · approved · source: planning:EPIC-003

Turn uploaded files into a searchable knowledge base: extract text, chunk, embed locally, and store embeddings/metadata in PostgreSQL via pgvector.

Supports a single organisation with up to a few thousand documents.

**Related:** US-010, US-011, US-012

### EPIC-004 · approved · source: planning:EPIC-004

Answer natural-language employee questions using retrieval plus Azure OpenAI, preferring and citing uploaded documents, with a clear general-knowledge fallback and multi-turn support.

Azure OpenAI preferred for North American data-residency. Assumption to confirm: Azure OpenAI is used and requires an API key such as <azure-openai-api-key>.

**Related:** US-013, US-014, US-015, US-016

### EPIC-005 · approved · source: planning:EPIC-005

Save each user's conversations so they can be revisited, keeping history strictly private to the user who created it.

History is per user and visible only to its owner.

**Related:** US-017, US-018

### EPIC-006 · approved · source: planning:EPIC-006

Build to North American data-residency and NERC CIP critical-infrastructure security expectations: safe secret handling, mandatory authentication, and data kept in North America.

Internal tool only — no payment/billing functionality and no integration with operational systems or live meter data. Assumptions to confirm: Azure OpenAI and S3 regions are chosen to keep data in North America; passwords/secrets are never stored in plain text.

**Related:** US-019, US-020, US-021
<!-- sdlc:auto:end narrative -->

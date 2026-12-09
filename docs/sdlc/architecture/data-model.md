# Data Model

<!-- sdlc:auto:start entities -->
### users

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| entra_oid | varchar | False | — | False |
| email | varchar | False | — | False |
| display_name | varchar | False | — | True |
| role | varchar | False | — | False |
| is_active | boolean | False | — | False |
| created_at | timestamptz | False | — | False |

### sessions

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| user_id | uuid | False | users.id | False |
| token_hash | varchar | False | — | False |
| created_at | timestamptz | False | — | False |
| expires_at | timestamptz | False | — | False |
| revoked_at | timestamptz | False | — | True |

### documents

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| name | varchar | False | — | False |
| s3_key | varchar | False | — | False |
| format | varchar | False | — | False |
| status | varchar | False | — | False |
| failure_reason | text | False | — | True |
| version | integer | False | — | False |
| uploaded_by | uuid | False | users.id | False |
| upload_date | timestamptz | False | — | False |
| updated_at | timestamptz | False | — | False |

### passages

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| document_id | uuid | False | documents.id | False |
| chunk_index | integer | False | — | False |
| section | varchar | False | — | True |
| content | text | False | — | False |
| embedding | vector | False | — | False |
| created_at | timestamptz | False | — | False |

### conversations

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| user_id | uuid | False | users.id | False |
| title | varchar | False | — | True |
| created_at | timestamptz | False | — | False |
| updated_at | timestamptz | False | — | False |

### messages

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| conversation_id | uuid | False | conversations.id | False |
| role | varchar | False | — | False |
| content | text | False | — | False |
| from_documents | boolean | False | — | False |
| created_at | timestamptz | False | — | False |

### citations

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| message_id | uuid | False | messages.id | False |
| document_id | uuid | False | documents.id | False |
| passage_id | uuid | False | passages.id | True |
| document_name | varchar | False | — | False |
| section | varchar | False | — | True |

### audit_logs

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| user_id | uuid | False | users.id | True |
| action | varchar | False | — | False |
| target_type | varchar | False | — | True |
| target_id | varchar | False | — | True |
| ip_address | varchar | False | — | True |
| created_at | timestamptz | False | — | False |
<!-- sdlc:auto:end entities -->

<!-- sdlc:auto:start relationships -->
| Source | Target | Type |
|---|---|---|
| users | sessions | one-to-many |
| users | documents | one-to-many |
| users | conversations | one-to-many |
| documents | passages | one-to-many |
| conversations | messages | one-to-many |
| messages | citations | one-to-many |
| documents | citations | one-to-many |
| users | audit_logs | one-to-many |
<!-- sdlc:auto:end relationships -->

<!-- sdlc:auto:start er-diagram -->
```mermaid
erDiagram
  users {
    uuid id PK
    varchar entra_oid
    varchar email
    varchar display_name
    varchar role
    boolean is_active
    timestamptz created_at
  }
  sessions {
    uuid id PK
    uuid user_id FK
    varchar token_hash
    timestamptz created_at
    timestamptz expires_at
    timestamptz revoked_at
  }
  documents {
    uuid id PK
    varchar name
    varchar s3_key
    varchar format
    varchar status
    text failure_reason
    integer version
    uuid uploaded_by FK
    timestamptz upload_date
    timestamptz updated_at
  }
  passages {
    uuid id PK
    uuid document_id FK
    integer chunk_index
    varchar section
    text content
    vector embedding
    timestamptz created_at
  }
  conversations {
    uuid id PK
    uuid user_id FK
    varchar title
    timestamptz created_at
    timestamptz updated_at
  }
  messages {
    uuid id PK
    uuid conversation_id FK
    varchar role
    text content
    boolean from_documents
    timestamptz created_at
  }
  citations {
    uuid id PK
    uuid message_id FK
    uuid document_id FK
    uuid passage_id FK
    varchar document_name
    varchar section
  }
  audit_logs {
    uuid id PK
    uuid user_id FK
    varchar action
    varchar target_type
    varchar target_id
    varchar ip_address
    timestamptz created_at
  }
  users ||--o{ sessions : "one-to-many"
  users ||--o{ documents : "one-to-many"
  users ||--o{ conversations : "one-to-many"
  documents ||--o{ passages : "one-to-many"
  conversations ||--o{ messages : "one-to-many"
  messages ||--o{ citations : "one-to-many"
  documents ||--o{ citations : "one-to-many"
  users ||--o{ audit_logs : "one-to-many"
```
<!-- sdlc:auto:end er-diagram -->

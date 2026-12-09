<!-- sdlc:auto:start adr -->
# ADR-0003: Use PostgreSQL 16 for Database

Status: Accepted  
Date: 2026-12-09

## Context and Problem Statement

Which Database technology does the project use? Decided in architecture v1.

## Considered Options

- PostgreSQL 16
- MySQL
- MongoDB

## Decision Outcome

Chosen option: PostgreSQL 16, because One managed database holds users, sessions, document metadata, conversations, history and — via pgvector — passage embeddings, keeping relational data and search vectors together for a simpler NERC CIP review.

## Consequences

A few thousand documents sit comfortably within Postgres; an approximate pgvector index (IVFFlat/HNSW) keeps similarity search fast without a separate vector service.
<!-- sdlc:auto:end adr -->
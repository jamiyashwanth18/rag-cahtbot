<!-- sdlc:auto:start adr -->
# ADR-0002: Use FastAPI 0.115 for Backend

Status: Accepted  
Date: 2026-12-09

## Context and Problem Statement

Which Backend technology does the project use? Decided in architecture v1.

## Considered Options

- FastAPI 0.115
- Django REST Framework
- Flask

## Decision Outcome

Chosen option: FastAPI 0.115, because Python hosts the strongest document-parsing and AI client libraries and the local embedding model, and FastAPI async streaming pushes Azure OpenAI answers to the browser token-by-token at tens-to-hundreds of users.

## Consequences

CPU-bound embedding runs in the background worker to keep API request latency low; the API handles only query-time embedding.
<!-- sdlc:auto:end adr -->
<!-- sdlc:auto:start adr -->
# ADR-0001: Use React 19 for Frontend

Status: Accepted  
Date: 2026-12-09

## Context and Problem Statement

Which Frontend technology does the project use? Decided in architecture v1.

## Considered Options

- React 19
- Vue 3
- Svelte

## Decision Outcome

Chosen option: React 19, because Delivers the responsive, stateful chat UI with token-by-token streaming, clickable citations and an admin document screen as a two-origin SPA that stores the opaque session token and sends it as a bearer header.

## Consequences

A browser-only SPA needs no SSR; it reads the API base URL from VITE_API_BASE_URL and relies on the API for all data, so no secrets live in the frontend.
<!-- sdlc:auto:end adr -->
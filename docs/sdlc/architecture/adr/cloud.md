<!-- sdlc:auto:start adr -->
# ADR-0004: Use AWS for Cloud

Status: Accepted  
Date: 2026-12-09

## Context and Problem Statement

Which Cloud technology does the project use? Decided in architecture v1.

## Considered Options

- AWS
- Microsoft Azure
- Google Cloud

## Decision Outcome

Chosen option: AWS, because North American regions let all stored data (S3, RDS, Redis) be pinned to US/Canada for residency, with managed Postgres, object storage and Fargate container hosting plus the access controls and logging needed to evidence NERC CIP expectations.

## Consequences

Azure OpenAI is consumed cross-cloud over HTTPS but stays in a North American region under enterprise data terms; only the LLM call leaves AWS and no document text leaves North America.
<!-- sdlc:auto:end adr -->
# Deployment Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start how-it-deploys -->
Pushes to `main` run `.github/workflows/deploy.yml`, which builds the API image (if there is a backend) and deploys the SPA to AWS Amplify. Commits touching only `docs/sdlc/**` don't deploy. Deployments can also be started from the platform's Deployment tab.
<!-- sdlc:auto:end how-it-deploys -->

<!-- sdlc:auto:start environments -->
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
<!-- sdlc:auto:end environments -->

<!-- sdlc:auto:start live -->
_Not deployed yet._
<!-- sdlc:auto:end live -->

<!-- sdlc:auto:start topology -->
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
<!-- sdlc:auto:end topology -->

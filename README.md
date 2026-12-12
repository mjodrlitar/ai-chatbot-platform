# AI Chatbot Platform

A team university project for creating configurable AI chatbots, managing user personas and chat sessions, and interacting with language model providers. The application consists of a Go GraphQL backend, a Next.js web client, a Python AI service and PostgreSQL.

## Features

- User registration, login and JWT-based authentication.
- Creation and management of chatbots, personas and conversations.
- Public and private chatbots, search and pagination.
- Resource-level authorization using custom GraphQL directives.
- Configurable generation parameters and model providers.
- Message generation through a separate Python service over gRPC.

## Architecture

```mermaid
flowchart LR
    U[Browser] -->|HTTP :80| N[Nginx]
    N --> F[Next.js frontend]
    U -->|GraphQL /query :8080| B[Go backend]
    F -. Client-side API calls .-> B
    B -->|GORM| D[(PostgreSQL 17)]
    B -->|gRPC / Protobuf| A[Python AI service]
    A --> P[LLM providers]
```

Nginx proxies requests to the web frontend. The browser uses a separately configured GraphQL endpoint. The Go backend handles application data and access control; the Python service handles prompt composition and model-provider requests. Docker Compose defines the five local services.

## Technology stack

| Component | Technologies |
| --- | --- |
| Backend | Go 1.25, gqlgen, GraphQL, GORM |
| Authentication and authorization | JWT (HS256), Argon2id, custom GraphQL directives |
| Database | PostgreSQL 17 |
| Inter-service communication | gRPC, Protocol Buffers |
| AI service | Python 3.11, grpc.aio, LLM provider adapters |
| Frontend | Next.js 15, React 19, TypeScript, Redux Toolkit |
| Development infrastructure | Docker Compose, Nginx |
| Backend testing | Go testing, in-memory SQLite |

## My contribution — Maxim mjodrlitar (Go Backend Developer)

I was responsible for the core Go backend in this team project. My work included:

- Independently developing the main server-side application and its business logic.
- Contributing to the GraphQL API design and implementing backend resolvers.
- Adapting an existing PostgreSQL schema to the new application requirements using GORM.
- Implementing JWT authentication, request middleware and resource-level authorization, including the `@hasAuthToken`, `@belongsTo` and `@isPublic` directives.
- Testing the backend, including registration, input validation, duplicate-account handling and password hashing checks.

The frontend, Python AI service, gRPC integration and deployment configuration were team components, not claimed as my individual implementation.

## Repository structure

```text
.
├── backend/                 # Go application
│   ├── db/                  # Database connection and schema migration
│   ├── graph/               # GraphQL schema, resolvers and directives
│   │   └── resolvers_tests/ # Backend resolver tests
│   ├── middleware/          # Authentication and gRPC-related code
│   ├── models/              # Data models
│   └── utils/               # Shared helpers
├── frontend/                # Next.js web client
├── ai/                      # Python AI service and provider adapters
├── protos/                  # Protocol Buffer definitions
├── nginx/                   # Reverse proxy configuration
└── docker-compose.yaml      # Local multi-container environment
```

## Getting started

### Prerequisites

- Git
- Docker Engine and Docker Compose v2
- OpenSSL (optional, for generating local secrets)

Clone the repository:

```bash
git clone https://github.com/mjodrlitar/ai-chatbot-platform.git
cd ai-chatbot-platform
```

Create a local `.env` file in the repository root. The following commands generate development-only database and JWT secrets rather than using hardcoded credentials. Run them only for a new local environment; do not overwrite an existing configuration.

```bash
umask 077
cat > .env <<EOF_ENV
PG_USERNAME=chatbot
PG_DB=chatbot
PG_PASSWORD=$(openssl rand -hex 24)
JWT_SIGN_KEY=$(openssl rand -hex 32)
GRPC_URL=ai:50051
GRAPHQL_PORT=8080
CORS_ALLOW_ORIGIN=http://localhost
NEXT_PUBLIC_API_URL=http://localhost:8080/query
NEXT_PUBLIC_BASE_URL=http://localhost:8080
EOF_ENV
```

Start the services:

```bash
docker compose up --build -d
docker compose ps
```

| Endpoint | URL |
| --- | --- |
| Web application (Nginx) | http://localhost |
| Frontend (direct development port) | http://localhost:3000 |
| GraphQL Playground | http://localhost:8080/ |
| GraphQL API | http://localhost:8080/query |

Use the Nginx URL with the sample CORS configuration. If accessing the frontend directly on port 3000, change `CORS_ALLOW_ORIGIN` to `http://localhost:3000` and recreate the backend container. Model generation requires valid provider configuration; supply your own credentials only when needed. Never commit `.env` or provider API keys.

Stop the services with `docker compose down`.

## Backend tests

With Go 1.25 or newer and a C compiler (for the SQLite driver) installed:

```bash
cd backend
go mod download
CGO_ENABLED=1 go test ./graph/resolvers_tests -v
```

The tests use an in-memory SQLite database and do not require a running PostgreSQL instance for the registration test cases.

## Project status

This is an academic team project and a development environment, not a production-ready deployment. Some GraphQL field resolvers remain unfinished. The Compose configuration exposes development ports and uses unencrypted local gRPC; review network exposure, authentication, secret storage and TLS before deploying publicly. The documented setup reflects the repository configuration and should be validated locally.

Original team authorship is retained in the Git commit history.

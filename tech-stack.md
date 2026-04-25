# Technology Stack

## Frontend
- **Framework:** React
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State Management:** React Context or TanStack Query

## Backend
- **Framework:** Express.js
- **Language:** TypeScript
- **ORM:** Prisma
- **Authentication:** Database-backed sessions (stored in PostgreSQL)

## Database
- **Primary DB:** PostgreSQL
- **Session Store:** `connect-pg-simple` (or similar) within PostgreSQL

## AI & Integrations
- **AI Provider:** OpenAI (GPT-4o / Embeddings)
- **Email Service:** SendGrid (Inbound Parse for receiving, Web API for sending)

## Infrastructure (Proposed)
- **Hosting:** TBD (e.g., Render, Railway, or VPS)
- **Storage:** Cloud storage for ticket attachments (if requested)

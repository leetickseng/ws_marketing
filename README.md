# WhatsApp Marketing Automation Platform

A multi-tenant SaaS platform for businesses to manage WhatsApp marketing campaigns, contacts, and AI-generated content.

## Features

- **Multi-Tenancy**: Isolated data for each company.
- **Authentication**: JWT-based secure login with role-based access.
- **Contact Management**: CRUD, tagging, and CSV import.
- **Campaign Management**: Create, schedule, and track WhatsApp broadcasts.
- **AI Generator**: Marketing copy generation with different tones (Friendly, Professional, etc.).
- **WhatsApp Integration**: Ready for Evolution API.
- **Analytics Dashboard**: Overview of contacts, campaigns, and message delivery.

## Tech Stack

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Styling**: TailwindCSS
- **Icons**: Lucide React
- **Containerization**: Docker & Docker Compose

## Getting Started

### Prerequisites

- Node.js 20+
- Docker & Docker Compose
- Evolution API instance (for WhatsApp connectivity)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
4. Run with Docker:
   ```bash
   docker-compose up --build
   ```

### Manual Setup

If you prefer to run without Docker:

1. Update `DATABASE_URL` in `.env`
2. Run migrations:
   ```bash
   npx prisma db push
   ```
3. Seed the database (optional):
   ```bash
   node prisma/seed.mjs
   ```
4. Start development server:
   ```bash
   npm run dev
   ```

## Evolution API Integration

This platform is designed to work with [Evolution API](https://github.com/EvolutionAPI/evolution-api).
Configure your instance URL and API Key in the Settings panel of the dashboard.

## AI Content Generator

The AI module uses a template-based structure in the current version, ready to be integrated with OpenAI or other LLM providers.

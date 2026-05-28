# BallDeliveryControl

A Next.js 14 web application for controlling exceptional ball deliveries to ecommerce customers, built with the MAJA Sportswear design system and Supabase.

## Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS + MAJA Sportswear design system
- **Forms:** React Hook Form + Zod validation
- **Database:** PostgreSQL via Supabase
- **Notifications:** Sonner
- **Date handling:** date-fns

## Project Structure

```
src/
  app/                          # App Router pages
    page.tsx                    # Main page (state machine)
    layout.tsx                  # Root layout with Toaster
    globals.css                 # MAJA design system + Tailwind
  features/
    folio-delivery/             # Feature module
      components/
        FolioSearchForm.tsx     # Folio search form
        FolioRegistrationForm.tsx # Registration form
        FolioAlreadyRegisteredCard.tsx # Warning card for dupes
        FolioSuccessCard.tsx    # Success confirmation card
      schemas/
        folio.schema.ts         # Zod validation schemas
      actions/
        folio.actions.ts        # Server actions
      services/
        folio.service.ts        # Supabase DB operations
      types/
        folio.types.ts          # TypeScript interfaces
  components/ui/                # shadcn/ui components
  lib/
    supabase/
      client.ts                 # Browser Supabase client
      server.ts                 # Server Supabase client
    utils.ts                    # cn() utility
supabase/
  init.sql                      # Database schema
  kong.yml                      # Kong gateway config
docker-compose.yml              # Supabase local stack
```

## Getting Started

### 1. Prerequisites

- Node.js 18+
- Docker Desktop

### 2. Start Supabase

```bash
docker compose up -d
```

This starts PostgreSQL, Supabase Studio (port 54323), PostgREST API (port 54321), and the auth service.

### 3. Initialize the database

The `supabase/init.sql` script runs automatically on first container start. It creates the `ball_delivery_records` table with a unique constraint on `folio`.

### 4. Configure environment

The `.env.local` file is pre-configured for local Docker Supabase. If you need to change credentials, update:

```
NEXT_PUBLIC_SUPABASE_URL=http://localhost:54321
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-anon-key>
SUPABASE_SERVICE_ROLE_KEY=<your-service-role-key>
```

### 5. Run the app

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 6. Access Supabase Studio

Navigate to [http://localhost:54323](http://localhost:54323) to browse data via the Supabase Studio UI.

## Database Schema

```sql
ball_delivery_records
  id                UUID        PRIMARY KEY DEFAULT gen_random_uuid()
  folio             TEXT        NOT NULL UNIQUE
  customer_name     TEXT        NOT NULL
  collaborator_name TEXT        NOT NULL
  store_name        TEXT        NOT NULL
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
```

## App Flow

1. **Initial:** User enters a folio number
2. **Searching:** Loading state while querying the database
3. **Not found:** Registration form appears pre-filled with folio
4. **Already registered:** Warning card with existing delivery details
5. **Registering:** Loading state while saving to database
6. **Success:** Confirmation with delivery summary

## MAJA Design System

The application follows the MAJA Sportswear design language:
- **Colors:** Black (#000000), neutral gray, white surfaces
- **Typography:** Inter font family with bold headings
- **Spacing:** Scale of 6px / 14px / 24px / 40px / 64px
- **Corners:** 4px for buttons, 8px for cards
- **Buttons:** White bg, black text, 48px height, 4px radius

## License

Private — MAJA Sportswear
# Registro-de-balones
# Registro-de-balones

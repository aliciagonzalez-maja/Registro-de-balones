# BallDeliveryControl — Setup Guide

A Next.js 15 application for controlling exceptional ball deliveries to ecommerce customers. Built with the MAJA Sportswear design system, Supabase for database + auth, and deployable to Cloudflare Workers or Vercel.

---

## Table of Contents

1. [Architecture Overview](#1-architecture-overview)
2. [Prerequisites](#2-prerequisites)
3. [Supabase Setup](#3-supabase-setup)
4. [Google OAuth Configuration](#4-google-oauth-configuration)
5. [Cloudflare Turnstile (Optional)](#5-cloudflare-turnstile-optional)
6. [Local Development](#6-local-development)
7. [Deploy to Cloudflare Workers](#7-deploy-to-cloudflare-workers)
8. [Deploy to Vercel](#8-deploy-to-vercel)
9. [Environment Variables Reference](#9-environment-variables-reference)
10. [Troubleshooting](#10-troubleshooting)

---

## 1. Architecture Overview

```
┌─────────────┐     ┌──────────────────┐     ┌─────────────────┐
│   Browser   │────▶│ Cloudflare/Vercel│────▶│   Supabase      │
│  (Next.js)  │     │   (Edge/Server)  │     │ (PostgreSQL+Auth)│
└─────────────┘     └──────────────────┘     └─────────────────┘
```

- **Frontend:** Next.js 15 App Router with React Server Components
- **Auth:** Supabase Auth with Google OAuth, restricted to `@majasportswear.com`
- **Database:** PostgreSQL via Supabase with Row Level Security
- **Bot Protection:** Cloudflare Turnstile (optional, skipped if not configured)
- **Rate Limiting:** In-memory per-IP and per-user (30/min IP, 60/min user)

---

## 2. Prerequisites

### 2.1 Install Node.js 20+

Download from [nodejs.org](https://nodejs.org/) or use a version manager:

```bash
# Using nvm (recommended)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
nvm install 20
nvm use 20
```

Verify installation:

```bash
node --version   # Should show v20.x or higher
npm --version    # Should show 10.x or higher
```

### 2.2 Install Git

Download from [git-scm.com](https://git-scm.com/) or use your package manager:

```bash
# macOS
brew install git

# Ubuntu/Debian
sudo apt install git
```

### 2.3 Clone the Repository

```bash
git clone https://github.com/aliciagonzalez-maja/Registro-de-balones.git
cd Registro-de-balones
```

### 2.4 Install Dependencies

```bash
npm install
```

This installs all packages listed in `package.json` into `node_modules/`. The `node_modules/` folder is **not committed** to Git (see `.gitignore`).

---

## 3. Supabase Setup

### 3.1 Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign in
2. Click **"New Project"**
3. Choose your organization (or create one)
4. Fill in:
   - **Name:** `registro-de-balones`
   - **Database Password:** Generate a strong password and **save it**
   - **Region:** Choose the closest to your users
5. Click **"Create new project"** and wait ~2 minutes

### 3.2 Run the Database Schema

1. In your Supabase dashboard, click **"SQL Editor"** in the left sidebar
2. Click **"New query"**
3. Open the file `supabase/init.sql` from this project and copy its contents
4. Paste into the SQL editor and click **"Run"** (or press Cmd/Ctrl + Enter)

You should see a success message. This creates:
- The `ball_delivery_records` table
- An index on the `folio` column
- A trigger to auto-update `updated_at`

### 3.3 Get Your API Keys

1. Go to **Settings** (gear icon) → **API**
2. Under **Project URL**, copy the URL (looks like `https://xxxxx.supabase.co`)
3. Under **Project API keys**, find:
   - **anon public** — copy this key
   - **service_role** (secret) — copy this key (⚠️ never expose this in the browser)

You will need all three values for the next steps.

---

## 4. Google OAuth Configuration

### 4.1 Create a Google Cloud Project

1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Click the project selector at the top → **"New Project"**
3. Name it `registro-de-balones` and click **Create**
4. Select the project once it's ready

### 4.2 Configure the OAuth Consent Screen

1. Go to **APIs & Services** → **OAuth consent screen**
2. Select **External** and click **Create**
3. Fill in:
   - **App name:** `Registro de Balones`
   - **User support email:** Your email
   - **Developer contact email:** Your email
4. Click **Save and Continue** through Scopes and Test Users
5. Click **Back to Dashboard**

### 4.3 Create OAuth Credentials

1. Go to **APIs & Services** → **Credentials**
2. Click **"+ Create Credentials"** → **OAuth client ID**
3. Application type: **Web application**
4. Name: `registro-de-balones`
5. Under **Authorized redirect URIs**, add:
   - `http://localhost:3000/auth/callback` (for local development)
   - Your production URL (see deployment sections below)
6. Click **Create**
7. Copy the **Client ID** and **Client Secret**

### 4.4 Enable Google OAuth in Supabase

1. In Supabase dashboard, go to **Authentication** → **Providers**
2. Find **Google** and click on it
3. Toggle **Enable Sign in with Google**
4. Paste your Google **Client ID** and **Client Secret**
5. Click **Save**

### 4.5 Configure Redirect URLs in Supabase

1. Go to **Authentication** → **URL Configuration**
2. Set **Site URL** to your production URL:
   - Cloudflare: `https://registro-de-balones.<subdomain>.workers.dev`
   - Vercel: `https://registro-de-balones.vercel.app`
   - Local: `http://localhost:3000`
3. Under **Redirect URLs**, click **Add URL** and add:
   - `http://localhost:3000/auth/callback`
   - Your production `/auth/callback` URL

---

## 5. Cloudflare Turnstile (Optional)

The app includes Turnstile bot protection. If you don't configure it, the check is automatically skipped.

### 5.1 Create a Turnstile Site

1. Go to [dash.cloudflare.com](https://dash.cloudflare.com) → **Turnstile**
2. Click **"Add a site"**
3. **Name:** `registro-de-balones`
4. **Domain:** Add your deployment domain
5. **Widget Mode:** `Managed` or `Invisible`
6. Click **Create**
7. Copy the **Site Key** and **Secret Key**

### 5.2 Add to Environment Variables

Add these to your `.env.local` (local) or deployment platform secrets:

```
TURNSTILE_SITE_KEY=your-site-key
TURNSTILE_SECRET_KEY=your-secret-key
```

---

## 6. Local Development

### 6.1 Create the Environment File

```bash
cp .env.example .env.local
```

Open `.env.local` and fill in your values:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Optional (if you set up Turnstile):

```env
TURNSTILE_SITE_KEY=your-site-key
TURNSTILE_SECRET_KEY=your-secret-key
```

### 6.2 Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6.3 What Happens When You Run the App

1. You land on `/login` (the middleware redirects you if not authenticated)
2. Click **"Iniciar sesión con Google"**
3. Sign in with a `@majasportswear.com` account
4. You are redirected to `/` — the main delivery validation page
5. Enter a folio number to search or register a delivery

### 6.4 Available Scripts

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Production build
npm run start    # Start production server (requires build first)
npm run lint     # Run ESLint
npm run audit    # Security audit (checks for vulnerable packages)
```

---

## 7. Deploy to Cloudflare Workers

### 7.1 Install Wrangler

Wrangler is the Cloudflare CLI tool. It is already in `devDependencies`, but you can also install it globally:

```bash
npm install -g wrangler
```

### 7.2 Login to Cloudflare

```bash
npx wrangler login
```

A browser window will open. Authorize the application. You should see:

```
Successfully logged in.
```

### 7.3 Configure the Project

The project already includes:
- `wrangler.jsonc` — Wrangler configuration
- `open-next.config.ts` — OpenNext Cloudflare adapter config

The worker name is `registro-de-balones`. If you want to change it, edit the `"name"` field in `wrangler.jsonc`.

### 7.4 Set Environment Secrets

Run these commands one by one. Each will prompt you for the value:

```bash
npx wrangler secret put NEXT_PUBLIC_SUPABASE_URL --name registro-de-balones
npx wrangler secret put NEXT_PUBLIC_SUPABASE_ANON_KEY --name registro-de-balones
npx wrangler secret put SUPABASE_SERVICE_ROLE_KEY --name registro-de-balones
npx wrangler secret put NEXT_PUBLIC_SITE_URL --name registro-de-balones
```

For each, paste the corresponding value from your `.env.local` file.

### 7.5 Build and Deploy

```bash
npm run deploy
```

This does two things:
1. `opennextjs-cloudflare build` — Compiles Next.js for Cloudflare Workers
2. `opennextjs-cloudflare deploy` — Uploads the worker to Cloudflare

After deployment, you will see your URL:

```
https://registro-de-balones.<your-subdomain>.workers.dev
```

### 7.6 Register a workers.dev Subdomain (First Time Only)

If you don't have a workers.dev subdomain yet:

1. Go to [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages**
2. Click **"Create a Workers.dev subdomain"**
3. Choose a name (e.g., `maja-sportswear`)
4. Your URL will be: `https://registro-de-balones.maja-sportswear.workers.dev`

Then redeploy:

```bash
npm run deploy
```

### 7.7 Update Supabase Redirect URLs

After deploying, go back to Supabase → **Authentication** → **URL Configuration** and add your Cloudflare URL to the redirect list:

```
https://registro-de-balones.<subdomain>.workers.dev/auth/callback
```

---

## 8. Deploy to Vercel

### 8.1 Install Vercel CLI

```bash
npm install -g vercel
```

### 8.2 Login

```bash
vercel login
```

### 8.3 First Deploy

```bash
vercel --yes
```

This links your project and deploys to a preview URL.

### 8.4 Set Environment Variables

```bash
vercel env add NEXT_PUBLIC_SUPABASE_URL production
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY production
vercel env add SUPABASE_SERVICE_ROLE_KEY production
vercel env add NEXT_PUBLIC_SITE_URL production
```

Paste the values when prompted.

### 8.5 Production Deploy

```bash
vercel --prod
```

### 8.6 Connect Git Repository (Automatic Deploys)

1. Go to [vercel.com](https://vercel.com) → your project → **Settings** → **Git**
2. Connect your GitHub repository
3. Every push to `main` will automatically deploy

### 8.7 Update Supabase Redirect URLs

Add your Vercel production URL to Supabase:

```
https://registro-de-balones.vercel.app/auth/callback
```

---

## 9. Environment Variables Reference

| Variable | Required | Description | Example |
|---|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Your Supabase project URL | `https://xxxxx.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase anon/public key | `eyJ...` |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Supabase service_role key (secret) | `eyJ...` |
| `NEXT_PUBLIC_SITE_URL` | Yes | Base URL of your deployment | `http://localhost:3000` |
| `TURNSTILE_SITE_KEY` | No | Cloudflare Turnstile site key | `0x4AAAAAAA...` |
| `TURNSTILE_SECRET_KEY` | No | Cloudflare Turnstile secret key | `0x4AAAAAAA...` |

**Important:**
- `NEXT_PUBLIC_` prefixed variables are visible in the browser
- `SUPABASE_SERVICE_ROLE_KEY` should **never** be exposed to the browser
- Never commit `.env.local` to Git (it is in `.gitignore`)

---

## 10. Troubleshooting

### Login redirects back to `/login`

- Check that your Google OAuth **Authorized redirect URIs** include your exact deployment URL + `/auth/callback`
- Check that Supabase **Site URL** matches your deployment URL
- Check that your email domain is `@majasportswear.com` (other domains are rejected)

### `Error de verificación de seguridad. Recargue la página.`

- This means Turnstile is configured but the token is missing or invalid
- If you don't want Turnstile, remove `TURNSTILE_SECRET_KEY` from your environment variables — the check will be skipped automatically
- If you do want Turnstile, make sure the widget is rendered on the client side

### `Error al buscar el folio`

- Verify your Supabase URL and anon key are correct
- Check that the `ball_delivery_records` table exists (run the SQL from `supabase/init.sql`)
- Check the Supabase logs in the dashboard for more details

### Build fails with `pnpm` error

- Remove `pnpm-lock.yaml` if it exists: `rm pnpm-lock.yaml`
- The project uses `npm`, not `pnpm`

### Wrangler says `Node.js v22 required`

- Wrangler v4+ requires Node.js 22
- The project uses Wrangler v3.112 which works with Node.js 20
- If you accidentally upgraded, run: `npm install -D wrangler@3.112.0`

### Cloudflare Worker returns empty response

- Check logs with: `npx wrangler tail registro-de-balones`
- Verify all secrets are set: `npx wrangler secret list --name registro-de-balones`
- Make sure the worker name in `wrangler.jsonc` matches the name you use in deploy commands

### `npm audit` shows vulnerabilities

Run:
```bash
npm audit fix
```

For breaking changes:
```bash
npm audit fix --force
```

Then re-run the build to confirm everything still works.

---

## Project Structure

```
├── src/
│   ├── app/                      # Next.js App Router pages
│   │   ├── page.tsx              # Main page (protected, redirects to /login)
│   │   ├── layout.tsx            # Root layout with Toaster
│   │   ├── home-page.tsx         # Main page component (state machine)
│   │   ├── globals.css           # Tailwind + MAJA design system styles
│   │   ├── login/page.tsx        # Login page with Google OAuth
│   │   └── auth/                 # Auth callback and signout routes
│   ├── features/
│   │   └── folio-delivery/       # Feature module
│   │       ├── actions/          # Server actions (search, register)
│   │       ├── components/       # UI components
│   │       ├── schemas/          # Zod validation schemas
│   │       ├── services/         # Supabase database operations
│   │       └── types/            # TypeScript interfaces
│   ├── lib/
│   │   ├── rate-limit.ts         # In-memory rate limiting
│   │   ├── turnstile.ts          # Cloudflare Turnstile verification
│   │   └── audit.ts              # Audit logging
│   └── middleware.ts             # Auth guard middleware
├── utils/
│   └── supabase/                 # Supabase client (browser, server, middleware)
├── supabase/
│   └── init.sql                  # Database schema
├── wrangler.jsonc                # Cloudflare Workers config
├── open-next.config.ts           # OpenNext Cloudflare adapter config
├── next.config.mjs               # Next.js configuration
├── tailwind.config.ts            # Tailwind CSS + MAJA design tokens
└── package.json
```

---

## License

Private — MAJA Sportswear

# Fieldnote

A small Next.js and TypeScript agricultural inventory app. Farmers register with their full name, email address, phone number, and password. Supabase provides authentication and the PostgreSQL database.

## Run locally

1. Install Node.js 20.9 or newer.
2. From the project folder, install dependencies:

   ```bash
   npm install
   ```

3. Create `env.local` in the project root by copying `.env.example`, then add your Supabase project URL and publishable key:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
   ```

   For example, in PowerShell run `Copy-Item .env.example env.local`. The Next.js configuration loads this `env.local` filename. Do not commit environment files or expose a Supabase secret key to the browser. The app uses the publishable key together with Supabase Auth and row-level security.

4. In your Supabase project, open **SQL Editor**, paste in `database.sql`, and run it. This creates the PostgreSQL products table and its user-specific row-level security policy, then refreshes the API schema cache. If the table was created already, re-run the script to refresh the cache.
5. In Supabase **Authentication → Providers**, enable **Email** and turn off **Confirm email**. The phone number is saved with the farmer's profile and is not used to sign in or send SMS messages.
6. Start the development server:

   ```bash
   npm run dev
   ```

7. Open `http://localhost:3000` and register with a full name, email address, phone number with country code, and a password of at least 8 characters.

## Pages

- `/` — a video-backed landing page with links to registration and login.
- `/register` — create an account using a full name, email address, phone number, and password.
- `/login` — sign in using an email address and password.
- `/dashboard` — product count, stock on hand, approximate inventory value, and low-stock products.
- `/products` — add and remove products, with category, quantity, unit, cost, and low-stock alert.

Product data is separated by account in PostgreSQL using row-level security. Inventory costs and values use the local currency you enter; currency conversion is not provided. The supplied farm video is served locally from `public/farm-background.mp4` on the landing, login, and registration pages.

Email addresses and phone numbers are not verified. This avoids verification steps, but means users can register with contact details they do not own; use this configuration only when that trade-off is acceptable.

If registration shows **Email Rate Exceeded**, Supabase is still sending confirmation emails and has reached its email limit. Turn off **Confirm email** under **Authentication → Providers → Email**. Remove the pending unconfirmed test user, or wait for the email rate limit to reset, before trying again.

## Project structure

This project uses the Next.js App Router. Each folder under `src/app` represents a URL segment; its `page.tsx` file renders that route. Shared UI, server actions, and integrations live in separate folders:

```text
.
├── public/                    # Static files served from the site root
├── src/
│   ├── app/
│   │   ├── actions/           # Server actions for auth and product changes
│   │   ├── dashboard/
│   │   │   └── page.tsx       # /dashboard
│   │   ├── login/
│   │   │   └── page.tsx       # /login
│   │   ├── products/
│   │   │   └── page.tsx       # /products
│   │   ├── register/
│   │   │   └── page.tsx       # /register
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout and metadata
│   │   └── page.tsx           # / (landing page)
│   ├── components/            # Shared interface components
│   └── lib/
│       ├── supabase/          # Supabase browser/server clients and helpers
│       └── types.ts           # Shared TypeScript types
├── database.sql               # Supabase database schema and row policies
├── .env.example               # Documented template for local configuration
└── env.local                  # Your local Supabase values (never commit)
```

Add a new route by creating `src/app/<route-name>/page.tsx`. Keep reusable UI in `src/components`, server actions in `src/app/actions`, and shared data or service helpers in `src/lib`.

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```

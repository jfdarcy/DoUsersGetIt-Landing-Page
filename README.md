# Do users get it?

Landing page for a suite of affordable UX research tools. Pay-as-you-go pricing. Tools coming soon: 5-second test, card sort, first-click test, heuristic review.

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Supabase**

   - Create a project at [supabase.com](https://supabase.com) (project: **do-users-get-it**)
   - Run the SQL in `supabase-migration.sql` in the Supabase SQL Editor
   - If the table already exists, run `supabase-migration-product.sql` to add per-product signups
   - Copy `.env.local.example` to `.env.local` and add your Supabase URL and anon key
   - View signups in Supabase → **Table Editor** → `notify_signups` (one row per email + product)

3. **Run locally**

   ```bash
   npm run dev
   ```

4. **Deploy to Vercel**

   - Connect your repo to Vercel
   - Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` as environment variables
   - Deploy

5. **Keep Supabase active (free tier)**

   Free-tier Supabase projects pause after ~7 days of inactivity. This repo includes a GitHub Actions workflow (`.github/workflows/supabase-keepalive.yml`) that pings the project twice a week.

   Add a repository secret in GitHub (**Settings → Secrets and variables → Actions**):

   - `SUPABASE_ANON_KEY` — same value as `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Vercel

   You can run the workflow manually anytime from the **Actions** tab via **Run workflow**.

# Do users get it?

Landing page for a suite of affordable UX research tools. Pay-as-you-go pricing. Tools coming soon: 5-second test, card sort, first-click test, heuristic review.

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Supabase**

   - Create a project at [supabase.com](https://supabase.com)
   - Run the SQL in `supabase-migration.sql` in the Supabase SQL Editor
   - Copy `.env.local.example` to `.env.local` and add your Supabase URL and anon key

3. **Run locally**

   ```bash
   npm run dev
   ```

4. **Deploy to Vercel**

   - Connect your repo to Vercel
   - Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` as environment variables
   - Deploy

# Connecting Supabase Before Hosting

This app works immediately in **Local Mode** (saving to `localStorage`) so you can preview it right away. To share live progress with your boss and entire QA team across devices:

1. **Create a Supabase Project** at [supabase.com](https://supabase.com).
2. **Run the Database Schema**:
   - Open **SQL Editor** in your Supabase dashboard.
   - Paste the contents of `supabase_schema.sql` and click **Run**.
3. **Add Environment Variables**:
   - Copy `.env.example` to `.env` (for local) or add them in your hosting provider (Vercel / Netlify / Cloudflare Pages):
     - `VITE_SUPABASE_URL` = your Project URL
     - `VITE_SUPABASE_ANON_KEY` = your `anon` public key
4. **Seed the 100 Test Cases**:
   - Open the hosted website once. If the database is empty, the app will automatically seed all 100 BuyyBox test cases (or you can click **Sync / Seed to Cloud** in the top bar).
5. **Real-Time Sync**:
   - Every status change, bug reason, lot assignment, and tester update syncs live to your Boss's screen and all testers!


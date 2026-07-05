# Career Watchlist — Setup Guide (Phase 1)

This gets the foundation live: accounts, sign-up/log-in, and the watchlist screen where you can add a company. The actual monitoring engine comes in Phase 3 — for now, adding a company just saves it.

## 1. Create your accounts (all free)
- **Supabase** — supabase.com → New project. Pick any name/password for the database (save it somewhere).
- **GitHub** — github.com → New repository (private is fine). Name it `career-watchlist`.
- **Vercel** — vercel.com → sign up with your GitHub account.

## 2. Set up the database
1. In Supabase, go to **SQL Editor** → **New query**.
2. Open `supabase/schema.sql` from this project, copy the whole thing, paste it in, click **Run**.
3. Go to **Project Settings → API**. You'll need two values from this page in step 4: the **Project URL** and the **anon public** key.

## 3. Upload the code to GitHub
1. On your new GitHub repo's page, click **uploading an existing file**.
2. Drag in every file and folder from this project (keeping the folder structure).
3. Commit the changes.

## 4. Deploy on Vercel
1. In Vercel, click **Add New → Project**, and select your `career-watchlist` repo.
2. Before deploying, expand **Environment Variables** and add:
   - `NEXT_PUBLIC_SUPABASE_URL` → your Supabase Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` → your Supabase anon public key
3. Click **Deploy**. In a minute or two you'll get a live link like `career-watchlist.vercel.app`.

## 5. Try it
Open your Vercel link, sign up with an email/password, and you should land on an empty watchlist. Try adding a company URL — it'll appear in the list (marked "Setting up…" since the monitoring engine isn't built yet).

---

Once this is working end-to-end, tell me and we'll move to Phase 2: filling in the company details automatically and building the recipe-generation engine.

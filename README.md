# Thapar Seniors Circle

Free, student-run placement guidance platform (2027 batch → 2028 batch). Static site + one tiny Vercel function. Backend: Supabase (Postgres, Auth with Google, Storage).

## Setup
1. **Supabase**: SQL Editor → run `supabase/schema.sql`, then `migration_v2.sql`, `migration_v3.sql`, `migration_v4.sql` and `migration_v5.sql`. Add yourself as admin:
   `insert into public.admins values ('you@gmail.com');`
   Admins approve mentors (Mentors tab) and also get all mentor powers. Approved mentors approve students.
2. **Google sign-in**: Google Cloud Console → Credentials → OAuth client (Web). Authorized redirect URI:
   `https://YOUR-PROJECT.supabase.co/auth/v1/callback`. Paste Client ID/Secret in Supabase → Authentication → Providers → Google.
3. **Supabase → Authentication → URL Configuration**: Site URL = your Vercel URL; add it to Redirect URLs too.
4. **Vercel**: push this folder to GitHub → Import in Vercel (Framework: Other). Add Environment Variables:
   `SUPABASE_URL` and `SUPABASE_ANON_KEY`. Redeploy.
5. Open the site, sign in with a senior Google account, and start approving.

Local test: `npx vercel dev` (with a `.env` copied from `.env.example`).

Security notes: the anon key is public by design; all protection comes from Row Level Security in `schema.sql`. Never put the service_role key in Vercel env vars for this project.

## Roles
- **Student** (batch 2027–2030): registers on the batch page (2028–2030) and gets instant access; mentors/admins can revoke.
- **Mentor** (batch 2027 and earlier): registers at `#/mentor`, approved by an admin.
- **Admin**: row in `admins` table.

## App features
- Installable PWA (manifest + service worker). Install button in the nav, a home banner, and Profile → Install app.
- Live chat, red dots and notifications use Supabase Realtime (run `migration_v4.sql`). Notifications show while the app is open or in the background; they are not true push (see below).
- Senior replies are anonymous in the UI and stored as "Senior".
- Unread dots are stored per device in localStorage.

### Optional upgrade: true push (app fully closed)
Needs Web Push (VAPID keys), a `push_subscriptions` table, and a server function triggered by Supabase Database Webhooks.

## Navigation
- Signed-in users are sent straight to the dashboard (`#/dashboard/<tab>`); the enrollment pages are for visitors.
- On phones the dashboard uses a bottom bar (up to 4 tabs + More) and chats open full screen.

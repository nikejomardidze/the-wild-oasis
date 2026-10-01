# The Wild Oasis

Hotel staff dashboard built with React, Vite, and Supabase.

## Run locally

1. Run `npm ci`.
2. Copy `.env.example` to `.env`.
3. Add your Supabase project URL and **publishable** key from Project Settings → API Keys. Older projects can use `VITE_SUPABASE_ANON_KEY` instead.
4. Run `npm run dev`.

Run `npm run build` and `npm run lint` to check the project.

## Security before using real data

The uploaded version contained a **service_role** key in `src/services/supabase.js`. This corrected version removes it. Treat the original key as compromised. In Supabase, migrate any backend use to a new secret key, then deactivate the legacy `service_role` key. Do not add secret or service role keys to any `VITE_` variable: Vite puts those values in the browser bundle.

Enable Row Level Security on the `bookings`, `cabins`, `guests`, and `settings` tables and configure appropriate policies. Review storage policies for `cabin-images` and `avatars`. The React route guard only controls what the browser shows; database rules must enforce access.

The **Create a new user** form uses public Auth signup through a separate client so it does not replace the current staff member's session. If you need admin-only invitations or account creation, implement that on a trusted server with a secret key and restrict public signup in Supabase.

The Supabase schema, policies, accounts, and storage buckets were not part of the ZIP. Those live integrations need to be checked against the connected project.

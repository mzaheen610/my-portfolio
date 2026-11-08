# Content admin setup

The public portfolio ships with curated starter content. Connecting Supabase turns `/admin` into the source of truth for projects and project photos.

1. Create a Supabase project.
2. In its SQL editor, run [`supabase/schema.sql`](./supabase/schema.sql).
3. In Authentication, create your owner account with email and password sign-in enabled.
4. Copy the project URL and anonymous public key into a local `.env` file using [`.env.example`](./.env.example) as the template.
5. Add the same two values to Vercel as `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`, then redeploy.
6. Visit `/admin`, sign in, and choose **Import starter collection**. Edit the records, replace placeholder/reused covers, and publish when ready.

Do not expose a Supabase service-role key in Vercel or a local `.env` file used by this Vite app. The anonymous public key is the correct browser key; row-level security in the schema protects write access.

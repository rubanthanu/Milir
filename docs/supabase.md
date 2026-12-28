# Set up Supabase for Milir offers

The current offers panel runs in local preview mode using IndexedDB. The following steps prepare the backend for shared publishing. The site will continue using local data until its storage adapter and staff login are connected. No Supabase setup is required to use the preview.

## 1. Create a dedicated project

1. Sign in to the [Supabase dashboard](https://supabase.com/dashboard) and create a project named `milir-offers` under an organisation the client controls. Choose a nearby available region, save the generated database password in a password manager and wait for the project to start.
2. Leave the Data API enabled with the `public` schema exposed. The setup SQL explicitly grants the required permissions.
3. Under **Authentication → Sign In / Providers**, keep email sign-in enabled and turn off **Allow new users to sign up** and anonymous sign-ins. Customers do not need accounts. These settings affect the whole project, so use a separate project if an existing app needs registrations.
4. Set **Authentication → URL Configuration → Site URL** to the development origin you actually use, such as `http://localhost:3000`. Use the production HTTPS origin before inviting staff in production. Add the exact callback addresses when implementing invitations or password recovery.

## 2. Create the poster bucket first

Under **Storage → New bucket**, enter `offer-artwork`. Leave **Public bucket** off. Set a file size limit of 5 MB and allow `image/jpeg`, `image/png` and `image/webp`. The limit and formats are suggested defaults for Milir. The migration checks the bucket name and privacy setting. It creates the access policies for you.

## 3. Create the tables and policies

Open **SQL Editor → New query** in that project. Paste all of [the migration](../supabase/migrations/20261227000000_milir_offers.sql) and click **Run** once. Run it as the project owner. Use this on a new project with no existing offers tables or broad Storage policies.

| Object | Purpose |
| --- | --- |
| `public.offer_admins` | List of staff user IDs. Website users can only check their own membership. |
| `public.offers` | Staff can add, edit, schedule, pause and archive offers. Customers can read current offers only. |
| `public.live_offers` | Read this on the homepage, including when a staff member previews the customer site. |
| `offer-artwork` | Private poster bucket. Visitors can read files referenced by visible offers. Staff can upload new files and remove unlinked ones. |

## 4. Give the first staff member access

In **Authentication → Users → Add user**, create a user with an email and a strong password controlled by the owner. For an owner-verified address, confirm it in the dashboard. Copy the **User UID**. Creating an Auth account alone gives no editing permissions.

In a **new** SQL Editor query, replace the placeholder with the UID and run the following.

```sql
insert into public.offer_admins (user_id)
values ('PASTE_AUTH_USER_UID_HERE'::uuid)
on conflict (user_id) do nothing;
```

Repeat for each approved staff member. To revoke offer access, remove the matching membership row in the dashboard's Table Editor. Keep the Supabase project dashboard limited to trusted project administrators.

## 5. Verify access

Run [verify-offers.sql](../supabase/verify-offers.sql) in a fresh SQL Editor query as the project owner after adding staff. It checks anonymous, non-staff and admin access using temporary data. A successful run ends without an exception and rolls back its test changes. It does not upload a poster or send a message.

## 6. Configure Next.js

Use the project's **Connect** dialog to get the **Project URL** and **Publishable key**. In PowerShell at the Milir project root, run the following once.

```powershell
if (!(Test-Path -LiteralPath .env.local)) { Copy-Item -LiteralPath .env.example -Destination .env.local }
```

Fill in the two values in `.env.local` beside `package.json`.

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_REPLACE_ME
```

Only use the publishable key. Keep the database password, `sb_secret_...` and legacy `service_role` keys out of browser code, Git and chat. The project already ignores `.env.local`. Keep the tracked `.env.example` blank.

To check the connection from the project root, run the following with Node.js 22.12 or later.

```powershell
node --env-file=.env.local supabase/check-connection.mjs
```

This makes a read-only request for at most one public offer ID. An empty list is expected before publishing an offer. Restart the development server after changing the environment. Set both values in the build environment for deployment. Next.js includes these public values at build time.

## 7. Connect the website in the implementation phase

- Use `@supabase/supabase-js` for browser reads and staff sign-in. A browser client supports this project's static export and server builds. Both deployments must enforce permissions in Supabase. Only show the editor after checking the signed-in user's membership.
- Fetch `live_offers` at runtime. Order by `featured_at` descending with nulls last, then `starts_on` and `id` descending. Use the first result as the featured ticket. Hide the section and its navigation link when empty. Refresh when the page regains focus and before opening an enquiry.
- Use `status = 'published'` with inclusive `starts_on` and `ends_on` dates in Sri Lanka time. A future start schedules the offer. Expiry requires no background job. Other states are `draft`, `paused` and `archived`.
- Store whole rupees in `price_lkr`, or leave it empty for a quote. Match `service_id` to `src/data/catalog.js`, such as `frames` or `mugs`. Keep all offer fields suitable for customers.
- Upload a new file under a unique name such as `<uuid>.webp` at the bucket root. Store only the file name in `artwork_path`. Use the Storage API with the current session and permission checks. Avoid long-lived signed URLs because they can continue working after an offer ends. Test real uploads and downloads in Supabase before launch.
- Format the generated numeric ID as a stable code such as `MD-014`. Build share links such as `/?offer=MD-014#offers`. Use the existing `whatsapp(message)` helper in `src/lib/quoteLinks.js` to include the code, title and optional price in a customer-reviewed draft. No WhatsApp credentials are needed for this flow.

## Official references

Follow the [Next.js quickstart](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs) for project credentials and the [API key guide](https://supabase.com/docs/guides/getting-started/api-keys) for key types. The relevant dashboard controls are documented in [Auth settings](https://supabase.com/docs/guides/auth/general-configuration) and [Storage buckets](https://supabase.com/docs/guides/storage/buckets/creating-buckets). Review [Data API access](https://supabase.com/docs/guides/api/securing-your-api) and [Storage policies](https://supabase.com/docs/guides/storage/security/access-control) before adding broader permissions.

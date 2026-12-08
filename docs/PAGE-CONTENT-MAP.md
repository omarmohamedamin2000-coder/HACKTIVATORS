# HACKTIVATORS content map

The homepage experience and its approved visual composition are intentionally unchanged in this release. Secondary pages now share the approved glass navigation and the same cinematic visual system.

## Main editable data
- `src/content/events.ts`: upcoming and past event cards. Current event names, summaries and locations are editable starter copy.
- `src/content/team.ts`: people, leadership, departments, branch leads and team rules.
- `src/content/socialLinks.ts`: social channels and the application form URL.
- `src/i18n/locales/ar.json` and `en.json`: all UI and story copy.
- `public/assets/`: replaceable images used by page heroes and cards.

## Page routing
- `/` Home (approved visual left unchanged)
- `/story` Our Story
- `/about` What We Do
- `/activities` Activity archive
- `/events` Upcoming events and past archive
- `/team` Team structure
- `/learning` Learning Hub
- `/opportunities` Opportunity board
- `/join` Application and community links

## Backend
`supabase/schema.sql` currently contains event publishing and admin authorization. `src/lib/communityEvents.ts` reads published events through the Supabase REST API if environment variables are configured; otherwise it uses `src/content/events.ts` as a local fallback.

No public sign-up information is written into the database in this version. The Join action remains linked to the supplied Google Form. A fully managed admin dashboard, account flow and CMS require the Supabase project URL, publishable/anon key, and an admin user created in Supabase Auth then added to `site_admins`. Never put a service-role key in frontend code.

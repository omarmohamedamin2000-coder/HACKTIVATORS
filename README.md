# HACKTIVATORS Website — v0.8.1

A bilingual React + TypeScript community website for HACKTIVATORS. This release focuses on a unified cinematic visual system across the secondary pages, a much more immersive React Three Fiber Our Story experience, and an interactive department map. The approved homepage and navigation composition are intentionally preserved.

## Requirements
- Node.js 20.19+ or 22.12+
- npm 10+

## Run locally
1. Extract the ZIP.
2. Open the extracted project folder containing `package.json` directly in VS Code.
3. Run:

```bash
npm install
npm run dev
```

## Validate / build

```bash
npm run typecheck
npm run build
npm run preview
```

## Main editable content
- Story (Arabic + English): `src/i18n/locales/ar.json` and `src/i18n/locales/en.json`
- Team structure: `src/content/team.ts`
- Events: `src/content/events.ts`
- Social channels and join form: `src/content/socialLinks.ts`
- Page visual assignments and brand images: `public/assets/` and the `PageHero` props in each page component

## Pages
- `/` Home — approved original composition, preserved
- `/story` Our Story — immersive sticky chapter journey; active scene changes as the visitor scrolls through the story
- `/about` What We Do — mission, approach and focus areas
- `/activities` Activities — documented activity archive with online / in-person filters
- `/events` Events — upcoming announcements and past-event archive
- `/team` Our Team — leadership, executive group, department constellation, people, branches and team rules
- `/learning` Learning Hub — original Canva, Python and Web Development learning paths
- `/opportunities` Opportunities — curated space for verified opportunities and resources
- `/join` Join Us — Google application form and official channels

## Design decisions in v0.8.1
- Home hero composition and its original artwork are untouched.
- Navbar layout, glass pill, item order and language control are untouched.
- Secondary pages use the same brand palette, glass surfaces, cinematic lighting and 3D depth language, but each page has its own visual scene.
- Our Story uses a persistent React Three Fiber Canvas with orbital geometry, seven chapter markers, a metallic 3D artifact frame, pointer-driven camera parallax and scroll-aware chapter selection. The featured artifact changes by chapter without remounting the Canvas.
- The Team page includes a clickable department constellation that jumps to each department's real roster card.
- Arabic RTL and English LTR are supported, including the new story scene and team map.
- Reduced-motion settings are respected by Motion and the new story effects. A CSS/WebGL fallback keeps the story readable on unsupported devices.

## Supabase events backend (not connected in this release)
The public events feed can read published event rows from Supabase. When Supabase is not configured or unavailable, the website uses local content from `src/content/events.ts`.

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL Editor.
3. Create an admin account using Supabase Auth.
4. Add that user's UUID to `public.site_admins` using the example at the end of the SQL file.
5. Configure the public project URL and anon/publishable key in the local environment.

Only the anon/publishable key belongs in the browser. Never expose a service-role key. A secure admin dashboard still needs to be implemented and connected; it is intentionally outside the design-first scope of this release.

## Event records and placeholder content
The dates 27 November and 24 October are interpreted as 2026. Their titles, summaries and locations remain editable placeholders because the team supplied the dates only. The upcoming event record is also a placeholder and should be replaced with the real announcement before public launch.

## Before public launch
- Confirm the exact titles, venues, summaries and photos for both past activities.
- Replace the upcoming event placeholder with the real name, date, venue, summary and registration URL.
- Confirm the Media and Evaluation & Secretariat department leads.
- Review the Google Form's data collection notice and permissions before sharing it publicly.
- Test Arabic RTL and English LTR on phone and desktop.
- Run `npm run typecheck` and `npm run build` after installing dependencies.

# Content & Feature Update Guide

## Text and language

Edit matching keys in:
- `src/i18n/locales/en.json`
- `src/i18n/locales/ar.json`

Keep the same nested key structure in both files. The website switches `dir` automatically between `ltr` and `rtl`.

## Homepage composition

- Hero and first-fold layout: `src/features/home/HomeLandingExperience.tsx`
- Homepage sections below the first fold: `src/features/home/HomePage.tsx`
- Header links and language toggle: `src/components/Navbar.tsx`
- Desktop/mobile visual layout and motion: `src/styles/global.css`
- Launch artwork: `public/assets/launch-scene-wide.webp`
- Story image: `public/assets/story-city.webp`
- Event thumbnail: `public/assets/event-summit-preview.webp`

The approved homepage composition and hero artwork are preserved. Its shared navigation now follows the approved order: Home, Our Story, What We Do, Activities, Events, Our Team, Join Us. Keep all important text, navigation and controls in React/HTML so that they remain accessible and editable. Secondary-page hero scenes are selected through the `image` prop in `PageHero` and should stay within the same cinematic brand treatment.

## Events and announcements

Add and edit events in `src/content/events.ts`. The file powers both the homepage preview and `/events`.

The first event is intentionally demo content. Replace it before launch. Each event can include:
- `slug`
- bilingual `title`, `summary`, `location`, `category`
- optional `date` (omit while TBA)
- `time`
- `status`: `announced`, `registration-open`, `completed` or `cancelled`
- optional `registrationUrl` and `image`
- optional `featured`

Upcoming events appear automatically. Completed or past events move into the archive.

## Other pages

- Full story archive: `src/features/story/StoryPage.tsx`
- Activities: `src/features/activities/ActivitiesPage.tsx`
- Team: `src/features/team/TeamPage.tsx`
- Events archive: `src/features/events/EventsPage.tsx`
- Learning Hub: `src/features/learning/LearningPage.tsx`
- What We Do: `src/features/about/AboutPage.tsx`
- Opportunities: `src/features/opportunities/OpportunitiesPage.tsx`
- Join: `src/features/join/JoinPage.tsx`

## Future content management

A CMS can replace the local content files later. Keep new pages reading content through a data layer rather than scattering literal content across shared components.

/**
 * Shared event content for the homepage preview and /events archive.
 * The two completed activities use the dates supplied by the team (27/11 and 24/10).
 * Their year is currently interpreted as 2026 based on the current project date.
 * Titles, summaries and locations are editable placeholders until confirmed details are supplied.
 */
export type EventStatus = 'announced' | 'registration-open' | 'completed' | 'cancelled'

export type CommunityEvent = {
  slug: string
  title: { en: string; ar: string }
  summary: { en: string; ar: string }
  date?: string
  time?: { en: string; ar: string }
  location: { en: string; ar: string }
  category: { en: string; ar: string }
  status: EventStatus
  registrationUrl?: string
  image?: string
  featured?: boolean
}

export const EVENTS: CommunityEvent[] = [
  {
    slug: 'hacktivators-activity-november-27',
    title: { en: 'HACKTIVATORS Community Activity', ar: 'فعالية من HACKTIVATORS' },
    summary: { en: 'One of the community activities. Full story, venue and photos can be added when confirmed.', ar: 'واحدة من فعاليات المجتمع. نقدر نضيف تفاصيل اليوم والمكان والصور لما تتأكد.' },
    date: '2026-11-27',
    location: { en: 'Details to be added', ar: 'التفاصيل هتتضاف' },
    category: { en: 'Community Activity', ar: 'نشاط مجتمعي' },
    status: 'completed',
    image: '/assets/event-summit-preview.webp',
  },
  {
    slug: 'hacktivators-activity-october-24',
    title: { en: 'HACKTIVATORS Community Activity', ar: 'فعالية من HACKTIVATORS' },
    summary: { en: 'Another step in our journey. Full story, venue and photos can be added when confirmed.', ar: 'خطوة تانية في رحلتنا. نقدر نضيف تفاصيل اليوم والمكان والصور لما تتأكد.' },
    date: '2026-10-24',
    location: { en: 'Details to be added', ar: 'التفاصيل هتتضاف' },
    category: { en: 'Community Activity', ar: 'نشاط مجتمعي' },
    status: 'completed',
    image: '/assets/story-city.webp',
  },
  {
    slug: 'hacktivators-next-chapter',
    title: { en: 'The Next HACKTIVATORS Chapter', ar: 'الفصل الجاي من HACKTIVATORS' },
    summary: { en: 'A new experience is taking shape. Follow our channels for the announcement.', ar: 'في تجربة جديدة بتتجهز. تابعونا عشان تكونوا أول ناس تعرفوا تفاصيلها.' },
    location: { en: 'To be announced', ar: 'سيتم الإعلان لاحقًا' },
    time: { en: 'To be announced', ar: 'سيتم الإعلان لاحقًا' },
    category: { en: 'Upcoming Community Event', ar: 'فعالية مجتمعية قادمة' },
    status: 'announced',
    image: '/assets/event-summit-preview.webp',
    featured: true,
  },
]

export function getUpcomingEvents(today = new Date(), source: CommunityEvent[] = EVENTS) {
  return source
    .filter((event) => event.status !== 'completed' && event.status !== 'cancelled' && (!event.date || new Date(`${event.date}T23:59:59`) >= today))
    .sort((a, b) => (a.date || '9999-12-31').localeCompare(b.date || '9999-12-31'))
}

export function getPastEvents(today = new Date(), source: CommunityEvent[] = EVENTS) {
  return source
    .filter((event) => event.status === 'completed' || event.status === 'cancelled' || Boolean(event.date && new Date(`${event.date}T23:59:59`) < today))
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
}

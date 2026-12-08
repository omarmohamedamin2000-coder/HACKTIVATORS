import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'motion/react'
import PageHero from '../../components/PageHero'
import ArrowLink from '../../components/ArrowLink'
import { getPastEvents, getUpcomingEvents } from '../../content/events'
import { useCommunityEvents } from '../../lib/communityEvents'
import EventCard from './EventCard'

export default function EventsPage() {
  const { t, i18n } = useTranslation()
  const { events } = useCommunityEvents()
  const [view, setView] = useState<'all' | 'upcoming' | 'past'>('all')
  const upcoming = useMemo(() => getUpcomingEvents(new Date(), events), [events])
  const past = useMemo(() => getPastEvents(new Date(), events), [events])
  const isArabic = i18n.language === 'ar'
  return <>
    <PageHero eyebrow={t('events.eyebrow')} title={t('events.title')} description={t('events.description')} image="/assets/launch-scene-wide.webp" visualImage="/assets/event-summit-preview.webp" visualMeta={isArabic ? 'إعلانات ولقاءات' : 'ANNOUNCEMENTS / GATHERINGS'} visualLabel={isArabic ? 'كل مقابلة بداية جديدة' : 'EVERY MEETUP STARTS SOMETHING'} index="05" variant="events" />
    <section className="container events-page-section events-page-v2">
      <div className="events-page-intro"><div><span className="eyebrow"><i />{isArabic ? 'خليك قريب من اللي جاي' : 'STAY CLOSE TO WHAT’S NEXT'}</span><h2>{isArabic ? 'كل مرة بنتقابل فيها، فيه حاجة جديدة بتبدأ.' : 'Every time we meet, something new begins.'}</h2></div><p>{isArabic ? 'هنا هتلاقي إعلانات الفعاليات، مواعيدها، أماكنها، وروابط التسجيل لما تكون متاحة. وبعد ما الفعالية تخلص، هتفضل موجودة في الأرشيف.' : 'Find event announcements, dates, locations and registration links when available. After each event, its story stays here in the archive.'}</p></div>
      <div className="events-filter-row"><div className="filter-group"><button className={view === 'all' ? 'filter-button active' : 'filter-button'} onClick={() => setView('all')}>{isArabic ? 'الكل' : 'All'}</button><button className={view === 'upcoming' ? 'filter-button active' : 'filter-button'} onClick={() => setView('upcoming')}>{t('events.upcoming')}</button><button className={view === 'past' ? 'filter-button active' : 'filter-button'} onClick={() => setView('past')}>{t('events.archive')}</button></div><span className="events-count">{String(events.length).padStart(2, '0')} / {isArabic ? 'فعالية' : 'EVENTS'}</span></div>
      {(view === 'all' || view === 'upcoming') && <section className="events-block-v2"><div className="events-section-title"><span className="eyebrow"><i />{t('events.upcoming')}</span><span className="events-count">{String(upcoming.length).padStart(2, '0')} / UPCOMING</span></div>{upcoming.length ? <div className="event-grid">{upcoming.map((event, index) => <motion.div key={event.slug} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .06 }}><EventCard event={event} /></motion.div>)}</div> : <div className="events-empty-state"><div className="event-empty-radar large" aria-hidden="true"><i /><b /><span /></div><div><h2>{t('events.emptyTitle')}</h2><p>{t('events.emptyText')}</p></div></div>}</section>}
      {(view === 'all' || view === 'past') && <section className="events-block-v2 events-past-block"><div className="events-section-title"><span className="eyebrow"><i />{t('events.archive')}</span><span className="events-count">{String(past.length).padStart(2, '0')} / ARCHIVE</span></div>{past.length ? <div className="event-grid">{past.map((event, index) => <motion.div key={event.slug} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .06 }}><EventCard event={event} /></motion.div>)}</div> : <div className="events-empty-state compact"><p>{isArabic ? 'لسه مفيش فعاليات سابقة مضافة للأرشيف.' : 'No past events have been added to the archive yet.'}</p></div>}</section>}
      <div className="events-back-link"><ArrowLink to="/activities" secondary>{t('events.backActivities')}</ArrowLink></div>
    </section>
  </>
}

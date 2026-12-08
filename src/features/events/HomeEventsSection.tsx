import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { getUpcomingEvents } from '../../content/events'
import { useCommunityEvents } from '../../lib/communityEvents'
import EventCard from './EventCard'

export default function HomeEventsSection() {
  const { t } = useTranslation()
  const { events } = useCommunityEvents()
  const upcoming = getUpcomingEvents(new Date(), events).slice(0, 2)

  return (
    <section className="home-events-section container" aria-labelledby="home-events-title">
      <div className="home-events-heading">
        <div>
          <span className="eyebrow"><i />{t('events.eyebrow')}</span>
          <h2 id="home-events-title">{t('events.upcoming')}</h2>
        </div>
        <Link className="events-view-all" to="/events">{t('events.viewEvents')} <span>↗</span></Link>
      </div>
      {upcoming.length ? (
        <div className="event-grid">{upcoming.map(event => <EventCard key={event.slug} event={event} />)}</div>
      ) : (
        <div className="event-empty-card">
          <div className="event-empty-radar" aria-hidden="true"><i /><b /><span /></div>
          <div className="event-empty-copy">
            <span className="eyebrow">TRANSMISSION / STANDBY</span>
            <h3>{t('events.emptyHomeTitle')}</h3>
            <p>{t('events.emptyHomeText')}</p>
          </div>
          <Link to="/events" className="event-empty-link">{t('events.viewEvents')} <span>↗</span></Link>
        </div>
      )}
    </section>
  )
}

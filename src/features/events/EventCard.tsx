import { useTranslation } from 'react-i18next'
import type { CommunityEvent } from '../../content/events'

type Props = { event: CommunityEvent }

export default function EventCard({ event }: Props) {
  const { t, i18n } = useTranslation()
  const language = i18n.language === 'ar' ? 'ar' : 'en'
  const date = event.date
    ? new Intl.DateTimeFormat(language === 'ar' ? 'ar-EG' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${event.date}T12:00:00`))
    : t('events.dateTba')

  return (
    <article className={`event-card ${event.featured ? 'is-featured' : ''}`}>
      <div className="event-card-art" aria-hidden="true">
        {event.image && <img className="event-card-thumb" src={event.image} alt="" />}
        <span className="event-card-orbit orbit-a" />
        <span className="event-card-orbit orbit-b" />
        <span className="event-card-code">HVT / EVENT</span>
        <b>{event.date ? String(new Date(`${event.date}T12:00:00`).getDate()).padStart(2, '0') : 'TBA'}</b>
        <span className="event-card-art-foot">{event.category[language]}</span>
      </div>
      <div className="event-card-copy">
        <div className="event-card-meta">
          <span className={`event-status status-${event.status}`}>{t(`events.status.${event.status}`)}</span>
          <span>{date}</span>
        </div>
        <h3>{event.title[language]}</h3>
        <p>{event.summary[language]}</p>
        <div className="event-card-location">
          <span>⌖</span>{event.location[language]}{event.time?.[language] ? ` · ${event.time[language]}` : ''}
        </div>
        {event.registrationUrl
          ? <a className="event-register-link" href={event.registrationUrl} target="_blank" rel="noreferrer">{t('events.register')} <span>↗</span></a>
          : <span className="event-details-note">{t('events.detailsSoon')}</span>}
      </div>
    </article>
  )
}

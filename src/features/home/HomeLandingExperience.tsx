import { useRef, useState, type PointerEvent } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { getUpcomingEvents } from '../../content/events'
import { useCommunityEvents } from '../../lib/communityEvents'

function Arrow() {
  return <span className="landing-arrow" aria-hidden="true">↗</span>
}

function CalendarMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="landing-calendar-icon">
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M7.5 3.5v4M16.5 3.5v4M4 9.5h16M8 13h2M14 13h2M8 16.5h2" />
    </svg>
  )
}

export default function HomeLandingExperience() {
  const { t, i18n } = useTranslation()
  const reducedMotion = useReducedMotion()
  const sceneRef = useRef<HTMLDivElement>(null)
  const { events } = useCommunityEvents()
  const event = getUpcomingEvents(new Date(), events)[0]
  const [slideIndex, setSlideIndex] = useState(0)
  const slides = [
    { titleA: t('landing.titleA'), titleB: t('landing.titleB'), description: t('landing.description') },
    { titleA: t('landing.slide2TitleA'), titleB: t('landing.slide2TitleB'), description: t('landing.slide2Description') },
    { titleA: t('landing.slide3TitleA'), titleB: t('landing.slide3TitleB'), description: t('landing.slide3Description') },
  ]
  const activeSlide = slides[slideIndex]
  const changeSlide = (direction: number) => setSlideIndex((current) => (current + direction + slides.length) % slides.length)
  const language = i18n.language === 'ar' ? 'ar' : 'en'

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reducedMotion || event.pointerType !== 'mouse' || !sceneRef.current) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    sceneRef.current.style.setProperty('--parallax-x', `${x * -9}px`)
    sceneRef.current.style.setProperty('--parallax-y', `${y * -6}px`)
  }

  const resetPointer = () => {
    sceneRef.current?.style.setProperty('--parallax-x', '0px')
    sceneRef.current?.style.setProperty('--parallax-y', '0px')
  }

  return (
    <section className="home-landing" id="top" onPointerMove={handlePointerMove} onPointerLeave={resetPointer}>
      <div className="landing-background" aria-hidden="true">
        <div className="landing-starfield" />
        <motion.div
          ref={sceneRef}
          className="landing-scene"
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reducedMotion ? 0 : 1.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <img src="/assets/launch-scene-wide.webp" alt="" fetchPriority="high" />
        </motion.div>
        <div className="landing-atmosphere" />
        <div className="landing-bottom-fade" />
      </div>

      <div className="landing-main-copy">
        <motion.div
          className="landing-copy-inner"
          initial={reducedMotion ? false : { opacity: 0, y: 25, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: reducedMotion ? 0 : 0.9, delay: reducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="landing-eyebrow"><i />{t('landing.eyebrow')}</span>
          <motion.h1
            key={`hero-title-${slideIndex}-${language}`}
            className="landing-title"
            initial={reducedMotion ? false : { opacity: 0, y: 16, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: reducedMotion ? 0 : 0.45 }}
          >
            <span>{activeSlide.titleA}</span>
            <span className="landing-title-gradient">{activeSlide.titleB}</span>
          </motion.h1>
          <motion.p key={`hero-description-${slideIndex}-${language}`} className="landing-description" initial={reducedMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.4, delay: .05 }}>{activeSlide.description}</motion.p>
          <div className="landing-actions">
            <a className="landing-button landing-button-primary" href="#introduction">
              {t('landing.explore')} <Arrow />
            </a>
            <Link className="landing-button landing-button-ghost" to="/story">
              <span className="landing-play" aria-hidden="true">▶</span>{t('landing.watchStory')}
            </Link>
          </div>
        </motion.div>
      </div>

      <a className="landing-scroll-cue" href="#home-preview" onClick={(e) => {
        e.preventDefault()
        document.getElementById('home-preview')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
      }}>
        <span className="landing-scroll-mouse"><i /></span>
        <span className="landing-scroll-line" />
        <span>{t('landing.scroll')}</span>
      </a>

      <div className="landing-bottom-panel" id="home-preview">
        <div className="landing-story-preview">
          <div className="landing-story-image" aria-hidden="true" />
          <div className="landing-story-shade" aria-hidden="true" />
          <div className="landing-story-copy">
            <span className="landing-section-kicker">{t('landing.storyEyebrow')}</span>
            <h2>{t('landing.storyTitle')}</h2>
            <p>{t('landing.storyText')}</p>
            <Link to="/story" className="landing-story-link">{t('landing.storyCta')} <Arrow /></Link>
          </div>
          <div className="landing-story-coordinate" aria-hidden="true">ORIGIN / THE FIRST IDEA</div>
        </div>

        <div className="landing-events-preview">
          <div className="landing-events-heading">
            <div className="landing-events-title-wrap">
              <CalendarMark />
              <h2>{t('landing.eventsEyebrow')}</h2>
            </div>
            <Link to="/events">{t('landing.viewAll')} <Arrow /></Link>
          </div>
          {event ? (
            <Link to="/events" className="landing-event-card">
              <div className="landing-event-image-wrap">
                <img src={event.image || '/assets/event-summit-preview.webp'} alt="" loading="lazy" />
                <span className="landing-event-image-index">HVT / EVENT</span>
              </div>
              <div className="landing-event-copy">
                <span className={`landing-event-status status-${event.status}`}>{event.status === 'announced' ? t('events.status.announced') : t(`events.status.${event.status}`)}</span>
                <h3>{event.title[language]}</h3>
                <p>{event.summary[language]}</p>
                <div className="landing-event-meta">
                  <span><CalendarMark />{event.date ? new Intl.DateTimeFormat(language === 'ar' ? 'ar-EG' : 'en-US', { day: 'numeric', month: 'short' }).format(new Date(`${event.date}T12:00:00`)) : t('events.dateTba')}</span>
                  <span><i className="landing-location-pin" />{event.location[language]}</span>
                </div>
              </div>
            </Link>
          ) : (
            <article className="landing-event-empty">
              <span className="landing-event-empty-orbit" aria-hidden="true" />
              <div><span className="landing-event-status">{t('events.status.announced')}</span><h3>{t('events.emptyHomeTitle')}</h3><p>{t('events.emptyHomeText')}</p></div>
            </article>
          )}
        </div>

        <div className="landing-bottom-progress" aria-label={t('landing.slideProgress')}>
          <span>{String(slideIndex + 1).padStart(2, '0')} <i>/</i> 03</span><b><i style={{ width: `${((slideIndex + 1) / slides.length) * 100}%` }} /></b>
        </div>
        <div className="landing-bottom-arrows">
          <button type="button" aria-label={t('landing.previousSlide')} onClick={() => changeSlide(-1)}>←</button>
          <button type="button" aria-label={t('landing.nextSlide')} onClick={() => changeSlide(1)}>→</button>
        </div>
      </div>
    </section>
  )
}

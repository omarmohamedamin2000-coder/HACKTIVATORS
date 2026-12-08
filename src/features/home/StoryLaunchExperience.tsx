import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import DigitalUniverseCanvas from '../../scenes/DigitalUniverse'

type StoryChapter = { id: string; title: string; text: string; kicker: string; short: string }

export default function StoryLaunchExperience() {
  const { t, i18n } = useTranslation()
  const reducedMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const progressRef = useRef(0)
  const pointerRef = useRef({ x: 0, y: 0 })
  const [activeIndex, setActiveIndex] = useState(0)
  const [mobile, setMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 700)

  const chapters: StoryChapter[] = useMemo(() => [
    { id: 'arrival', kicker: t('experience.arrivalKicker'), title: t('experience.arrivalTitle'), text: t('experience.arrivalText'), short: t('experience.arrivalShort') },
    { id: 'brand', kicker: t('experience.brandKicker'), title: 'HACKTIVATORS', text: t('experience.brandText'), short: t('experience.brandShort') },
    { id: 'question', kicker: t('experience.questionKicker'), title: t('experience.questionTitle'), text: t('experience.questionText'), short: t('experience.questionShort') },
    { id: 'founder', kicker: t('experience.founderKicker'), title: t('story.founder'), text: t('story.founderText'), short: t('experience.founderShort') },
    { id: 'first', kicker: t('experience.firstKicker'), title: t('story.firstPost'), text: t('story.firstPostText'), short: t('experience.firstShort') },
    { id: 'learning', kicker: t('experience.learningKicker'), title: t('story.online'), text: t('story.onlineText'), short: t('experience.learningShort') },
    { id: 'team', kicker: t('experience.teamKicker'), title: t('story.team'), text: t('story.teamText'), short: t('experience.teamShort') },
    { id: 'real', kicker: t('experience.realKicker'), title: t('story.offline'), text: t('story.offlineText'), short: t('experience.realShort') },
    { id: 'identity', kicker: t('experience.identityKicker'), title: t('story.building'), text: t('story.buildingText'), short: t('experience.identityShort') },
    { id: 'future', kicker: t('experience.futureKicker'), title: t('story.now'), text: t('story.nowText'), short: t('experience.futureShort') },
  ], [t, i18n.language])

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    let frame = 0
    const update = () => {
      frame = 0
      const rect = section.getBoundingClientRect()
      const travel = Math.max(1, rect.height - window.innerHeight)
      const progress = Math.min(1, Math.max(0, -rect.top / travel))
      progressRef.current = progress
      const next = Math.min(chapters.length - 1, Math.floor(progress * chapters.length))
      setActiveIndex((current) => current === next ? current : next)
    }
    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    const onResize = () => {
      setMobile(window.innerWidth < 700)
      requestUpdate()
    }
    update()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', onResize)
    }
  }, [chapters.length])

  const moveToChapter = (index: number) => {
    const section = sectionRef.current
    if (!section) return
    const top = section.getBoundingClientRect().top + window.scrollY
    const travel = section.offsetHeight - window.innerHeight
    const target = top + travel * (index / chapters.length)
    window.scrollTo({ top: target, behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  const skipIntro = () => moveToChapter(chapters.length - 1)
  const chapter = chapters[activeIndex]

  return (
    <section ref={sectionRef} className="story-launch-section" id="top" aria-label={t('experience.ariaLabel')}>
      <div className="story-launch-sticky" onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect()
        pointerRef.current.x = ((event.clientX - rect.left) / rect.width - 0.5) * 2
        pointerRef.current.y = -((event.clientY - rect.top) / rect.height - 0.5) * 2
      }} onPointerLeave={() => { pointerRef.current.x = 0; pointerRef.current.y = 0 }}>
        <DigitalUniverseCanvas motion={{ progress: progressRef, pointer: pointerRef }} mobile={mobile} />
        <div className="universe-vignette" aria-hidden="true" />
        <div className="universe-grain" aria-hidden="true" />

        <div className={`experience-copy ${activeIndex <= 1 ? 'is-opening' : ''}`}>
          <AnimatePresence mode="wait">
            {chapter.id === 'brand' ? (
              <motion.div
                className="experience-copy-inner brand-reveal-copy"
                key={chapter.id + i18n.language}
                initial={reducedMotion ? false : { opacity: 0, y: 18, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -12, filter: 'blur(5px)' }}
                transition={{ duration: reducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="eyebrow"><i />{chapter.kicker}</span>
                <h1 className="brand-lettermark" aria-label="HACKTIVATORS">
                  {Array.from('HACKTIVATORS').map((letter, index) => (
                    <motion.span
                      key={`${letter}-${index}`}
                      initial={reducedMotion ? false : { opacity: 0, y: 26, rotateX: 68, filter: 'blur(8px)' }}
                      animate={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }}
                      transition={{ duration: reducedMotion ? 0 : 0.42, delay: reducedMotion ? 0 : index * 0.095, ease: [0.2, 0.75, 0.2, 1] }}
                    >{letter}</motion.span>
                  ))}
                </h1>
                <p>{chapter.text}</p>
                <span className="brand-reveal-tagline">{t('experience.brandTagline')}</span>
              </motion.div>
            ) : chapter.id === 'arrival' ? (
              <motion.div
                className="experience-copy-inner arrival-copy"
                key={chapter.id + i18n.language}
                initial={reducedMotion ? false : { opacity: 0, y: 18, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -12, filter: 'blur(5px)' }}
                transition={{ duration: reducedMotion ? 0 : 0.55 }}
              >
                <span className="eyebrow"><i />{chapter.kicker}</span>
                <h1>{chapter.title}</h1>
                <span className="arrival-coordinate">HVT / 001 — LANDING SEQUENCE</span>
              </motion.div>
            ) : (
              <motion.div
              className="experience-copy-inner"
              key={chapter.id + i18n.language}
              initial={reducedMotion ? false : { opacity: 0, y: 24, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -16, filter: 'blur(5px)' }}
              transition={{ duration: reducedMotion ? 0 : 0.62, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="eyebrow"><i />{chapter.kicker}</span>
              <h1>{chapter.title}</h1>
              <p>{chapter.text}</p>
              {activeIndex === 2 && (
                <div className="experience-actions">
                  <button className="experience-primary" onClick={() => moveToChapter(3)}>{t('experience.beginStory')} <span>↗</span></button>
                  <Link className="experience-secondary" to="/join">{t('hero.secondary')}</Link>
                </div>
              )}
              {activeIndex === chapters.length - 1 && (
                <div className="experience-actions">
                  <Link className="experience-primary" to="/about">{t('experience.exploreCommunity')} <span>↗</span></Link>
                  <Link className="experience-secondary" to="/story">{t('home.storyCta')}</Link>
                </div>
              )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="experience-topline">
          <span>{t('experience.universeLabel')}</span>
          <button type="button" onClick={skipIntro}>{t('hero.skip')} <span>↗</span></button>
        </div>

        <div className="experience-side-note"><span className="side-scroll-line" />{t('hero.scroll')}</div>

        <div className="experience-timeline" aria-label={t('experience.chapters')}>
          <div className="experience-progress-copy"><strong>{String(activeIndex + 1).padStart(2, '0')}</strong><span>/ {String(chapters.length).padStart(2, '0')}</span></div>
          <div className="experience-rail">
            <span className="experience-rail-fill" style={{ width: `${(activeIndex / (chapters.length - 1)) * 100}%` }} />
            {chapters.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={`experience-node ${index === activeIndex ? 'active' : ''} ${index < activeIndex ? 'visited' : ''}`}
                onClick={() => moveToChapter(index)}
                aria-label={`${index + 1}. ${item.short}`}
                aria-current={index === activeIndex ? 'step' : undefined}
              >
                <span className="node-dot" />
                <span className="node-label">{item.short}</span>
              </button>
            ))}
          </div>
          <div className="experience-hint">{t('experience.scrollToTravel')}</div>
        </div>

        <div className="experience-corner-mark"><span>H</span><i />{t('hero.tagline')}</div>
      </div>
    </section>
  )
}

import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import PageHero from '../../components/PageHero'
import StoryOrbitScene from '../../scenes/StoryOrbitScene'

const chapterKeys = ['founder', 'firstPost', 'online', 'team', 'offline', 'building', 'now'] as const

const chapterVisuals = [
  { image: '/assets/story-world.webp', fit: 'cover', meta: 'ORIGIN / THE FIRST IDEA', note: 'A story visual' },
  { image: '/assets/first-online-announcement.webp', fit: 'document', meta: 'JUNE 05 / ORIGINAL ANNOUNCEMENT', note: 'Original announcement' },
  { image: '/assets/orbit-launch-wide.webp', fit: 'cover', meta: 'ONLINE LEARNING / WHATSAPP GROUPS', note: 'A story visual' },
  { image: '/assets/hacktivators-emblem.png', fit: 'emblem', meta: 'PEOPLE / DEPARTMENTS / COMMUNITY', note: 'Community identity' },
  { image: '/assets/event-summit-preview.webp', fit: 'cover', meta: 'BEYOND THE SCREEN / BANHA', note: 'A story visual' },
  { image: '/assets/launch-scene-wide.webp', fit: 'cover', meta: 'IDENTITY / TOOLS / ORGANIZATION', note: 'A story visual' },
  { image: '/assets/story-city.webp', fit: 'cover', meta: 'THE PRESENT / THE NEXT CHAPTER', note: 'A story visual' },
]

export default function StoryPage() {
  const { t, i18n } = useTranslation()
  const reducedMotion = useReducedMotion()
  const [selected, setSelected] = useState(0)
  const chapterRefs = useRef<Array<HTMLElement | null>>([])
  const isArabic = i18n.language === 'ar'

  const chapters = useMemo(() => chapterKeys.map((key, index) => ({
    key,
    number: String(index + 1).padStart(2, '0'),
    title: t(`story.${key}`),
    text: t(`story.${key}Text`),
    ...chapterVisuals[index],
  })), [t, i18n.language])

  useEffect(() => {
    const elements = chapterRefs.current.filter(Boolean) as HTMLElement[]
    if (!elements.length || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (!visible) return
      const index = Number((visible.target as HTMLElement).dataset.chapterIndex)
      if (Number.isFinite(index)) setSelected(index)
    }, { rootMargin: '-34% 0px -42% 0px', threshold: [0.12, 0.25, 0.45, 0.65] })

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [chapters.length])

  const activeChapter = chapters[selected]
  const jumpToChapter = (index: number) => {
    setSelected(index)
    chapterRefs.current[index]?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'center' })
  }

  return (
    <>
      <PageHero
        eyebrow={t('story.eyebrow')}
        title={t('story.title')}
        description={t('story.description')}
        image="/assets/story-world.webp"
        visualImage="/assets/first-online-announcement.webp"
        visualMeta={isArabic ? 'أول إعلان / 05 يونيو' : 'FIRST ANNOUNCEMENT / JUNE 05'}
        visualLabel={isArabic ? 'أول خطوة خرجت للنور' : 'THE FIRST STEP INTO THE WORLD'}
        index="02"
        variant="story"
      />

      <section className="story-journey container" aria-label={isArabic ? 'رحلة HACKTIVATORS' : 'The HACKTIVATORS journey'}>
        <header className="story-journey-intro">
          <div className="story-journey-intro-copy">
            <span className="eyebrow"><i />{isArabic ? 'تعالى نمشيها من الأول' : 'LET’S TAKE IT FROM THE BEGINNING'}</span>
            <h2>{isArabic ? 'مش هنعرضلك تواريخ وخلاص… هنحكيلك اللي حصل.' : 'Not just a list of dates. The moments that moved us forward.'}</h2>
            <p>{isArabic ? 'كل محطة هنا ليها حكاية، ووراها ناس جرّبت واتعلمت وكملت. انزل واحدة واحدة، أو اختار أي فصل من المسار عشان تكتشفه.' : 'Every stop has a story behind it — people who tried, learned and kept going. Scroll through the journey, or choose any chapter to explore it.'}</p>
          </div>
          <div className="story-journey-index"><strong>07</strong><span>{isArabic ? 'محطات' : 'CHAPTERS'}</span><i /></div>
        </header>

        <div className="story-journey-layout">
          <aside className="story-journey-stage-wrap">
            <div className="story-journey-stage" dir="ltr">
              <div className="story-stage-stars" aria-hidden="true" />
              <div className="story-stage-orbit story-stage-orbit-a" aria-hidden="true" />
              <div className="story-stage-orbit story-stage-orbit-b" aria-hidden="true" />
              <div className="story-stage-image-shell">
                <div
                  className="story-stage-fallback"
                  style={{ backgroundImage: 'url("/assets/story-world.webp")' }}
                  aria-hidden="true"
                />
                <StoryOrbitScene
                  backgroundImage="/assets/story-world.webp"
                  artifactImage={activeChapter.image}
                  artifactFit={activeChapter.fit as 'cover' | 'document' | 'emblem'}
                  selectedIndex={selected}
                  reducedMotion={Boolean(reducedMotion)}
                />
                <span className="story-stage-image-vignette" />
              </div>
              <div className="story-stage-topline"><span>HVT / FIELD ARCHIVE</span><span>{activeChapter.number} — 07</span></div>
              <div className="story-stage-marker marker-one"><i /><span>ORIGIN</span></div>
              <div className="story-stage-marker marker-two"><i /><span>IMPACT</span></div>
              <div className="story-stage-active-caption" dir={isArabic ? 'rtl' : 'ltr'}>
                <span>{activeChapter.meta}</span>
                <strong>{activeChapter.title}</strong>
                <small>{activeChapter.note}</small>
              </div>
              <div className="story-stage-bottomline"><span>THE STORY IS STILL BEING WRITTEN</span><b><i style={{ width: `${((selected + 1) / chapters.length) * 100}%` }} /></b></div>
            </div>
            <div className="story-stage-disclaimer">{isArabic ? 'المشاهد السينمائية للتعبير البصري؛ المستندات الأصلية موضّح عليها إنها أصلية.' : 'Cinematic scenes are visual interpretations; original documents are clearly identified.'}</div>
          </aside>

          <div className="story-chapter-list">
            <div className="story-chapter-list-head">
              <span className="eyebrow"><i />{isArabic ? 'المسار' : 'THE JOURNEY'}</span>
              <span>{String(selected + 1).padStart(2, '0')} / 07</span>
            </div>
            <div className="story-chapter-track" aria-hidden="true"><i style={{ height: `${((selected + 1) / chapters.length) * 100}%` }} /></div>
            {chapters.map((chapter, index) => (
              <motion.article
                key={chapter.key}
                ref={(node) => { chapterRefs.current[index] = node }}
                data-chapter-index={index}
                className={`story-chapter-entry ${selected === index ? 'is-active' : ''} ${index < selected ? 'is-passed' : ''}`}
                initial={reducedMotion ? false : { opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: reducedMotion ? 0 : 0.6, delay: reducedMotion ? 0 : 0.04 }}
              >
                <button type="button" className="story-chapter-trigger" onClick={() => jumpToChapter(index)} aria-pressed={selected === index}>
                  <span className="story-chapter-number"><i />{chapter.number}</span>
                  <span className="story-chapter-content">
                    <span className="story-chapter-meta">{chapter.meta}</span>
                    <strong>{chapter.title}</strong>
                    <span className="story-chapter-text">{chapter.text}</span>
                    <span className="story-chapter-action">{isArabic ? 'استكشف المحطة' : 'EXPLORE THIS CHAPTER'} <b>↗</b></span>
                  </span>
                  <span className="story-chapter-arrow" aria-hidden="true">↗</span>
                </button>
              </motion.article>
            ))}
          </div>
        </div>

        <footer className="story-journey-outro">
          <div><span className="eyebrow"><i />{isArabic ? 'لسه فيه مكان لخطوة جديدة' : 'THERE IS ROOM FOR ANOTHER FIRST STEP'}</span><h2>{isArabic ? 'الفصل الجاي ممكن تكون إنت جزء منه.' : 'The next chapter could include you.'}</h2><p>{isArabic ? 'لو عندك فضول تتعلم، أو مهارة تحب تشاركها، أو فكرة نفسك تجربها… تعالى نتعرف عليك.' : 'If you are curious to learn, have a skill to share or an idea you want to try, come say hello.'}</p></div>
          <Link to="/join" className="story-journey-join">{isArabic ? 'خليك جزء من الحكاية' : 'BECOME PART OF THE STORY'} <b>↗</b></Link>
        </footer>
      </section>
    </>
  )
}

import { useTranslation } from 'react-i18next'
import HomeLandingExperience from './HomeLandingExperience'
import ArrowLink from '../../components/ArrowLink'
import SectionHeading from '../../components/SectionHeading'
import { Link } from 'react-router'
import { SOCIAL_LINKS } from '../../content/socialLinks'

const pillars = [
  { n: '01', key: 'programming', icon: '</>', color: 'cyan' },
  { n: '02', key: 'design', icon: '✳', color: 'violet' },
  { n: '03', key: 'education', icon: '↗', color: 'gold' },
  { n: '04', key: 'community', icon: '◎', color: 'blue' },
]

export default function HomePage() {
  const { t } = useTranslation()
  return (
    <>
      <HomeLandingExperience />

      <section className="section intro-section container" id="introduction">
        <div className="intro-aside"><span className="index-number">01 / 04</span><div className="vertical-rule" /><span className="side-note">{t('home.pillars')}</span></div>
        <div className="intro-main">
          <SectionHeading eyebrow={t('home.introLabel')} title={t('home.introTitle')} description={t('home.introText')} />
          <div className="pillar-grid">
            {pillars.map((pillar) => (
              <article className={`pillar-card ${pillar.color}`} key={pillar.key}>
                <div className="pillar-top"><span>{pillar.n}</span><b>{pillar.icon}</b></div>
                <h3>{t(`about.${pillar.key}`)}</h3>
                <p>{t(`about.${pillar.key}Text`)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>


      <section className="section container activities-preview">
        <SectionHeading eyebrow={t('home.activitiesLabel')} title={t('home.activitiesTitle')} description={t('home.activitiesText')} />
        <div className="preview-cards">
          <article className="preview-card preview-online"><span className="preview-number">01</span><div><span className="eyebrow">ONLINE LEARNING</span><h3>{t('activities.online')}</h3><p>{t('activities.onlineText')}</p></div><ArrowLink to="/activities">{t('common.learnMore')}</ArrowLink></article>
          <article className="preview-card preview-school"><span className="preview-number">02</span><div><span className="eyebrow">IN-PERSON ACTIVITY</span><h3>{t('activities.school')}</h3><p>{t('activities.schoolText')}</p></div><ArrowLink to="/activities">{t('common.learnMore')}</ArrowLink></article>
        </div>
        <div className="section-end-link"><ArrowLink to="/activities" secondary>{t('home.viewActivities')}</ArrowLink></div>
      </section>

      <section className="home-community-links container">
        <div><span className="eyebrow">{t('home.communityLinksEyebrow')}</span><h2>{t('home.communityLinksTitle')}</h2><p>{t('home.communityLinksText')}</p></div>
        <div className="home-community-socials">{SOCIAL_LINKS.map((item) => <a key={item.id} href={item.url} target="_blank" rel="noreferrer">{item.label} <span>↗</span></a>)}</div>
        <Link className="home-community-events" to="/events">{t('nav.events')} ↗</Link>
      </section>

      <section className="join-band container">
        <div className="join-band-orbit" aria-hidden="true" />
        <div className="join-band-copy"><span className="eyebrow"><i />{t('home.joinTitle')}</span><h2>{t('home.joinText')}</h2></div>
        <ArrowLink to="/join">{t('home.joinCta')}</ArrowLink>
      </section>
    </>
  )
}

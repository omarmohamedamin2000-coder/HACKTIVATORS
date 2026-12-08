import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { SOCIAL_LINKS } from '../content/socialLinks'

export default function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <img src="/assets/hacktivators-logo.png" alt="" />
          <div><strong>HACKTIVATORS</strong><span>{t('footer.line')}</span></div>
        </div>
        <div className="footer-links">
          <span className="eyebrow">{t('footer.links')}</span>
          <Link to="/story">{t('nav.story')}</Link>
          <Link to="/activities">{t('nav.activities')}</Link>
          <Link to="/events">{t('nav.events')}</Link>
          <Link to="/team">{t('nav.team')}</Link>
          <Link to="/learning">{t('footer.learning')}</Link>
          <Link to="/opportunities">{t('footer.opportunities')}</Link>
          <Link to="/join">{t('nav.join')}</Link>
        </div>
        <div className="footer-socials">
          <span className="eyebrow">{t('footer.followUs')}</span>
          {SOCIAL_LINKS.map((item) => <a key={item.id} href={item.url} target="_blank" rel="noreferrer">{item.label} <span>↗</span></a>)}
        </div>
        <a className="back-top" href="#top" onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>↑ <span>{t('footer.backTop')}</span></a>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} {t('footer.copyright')}</span><span>{t('common.builtWith')}</span></div>
    </footer>
  )
}

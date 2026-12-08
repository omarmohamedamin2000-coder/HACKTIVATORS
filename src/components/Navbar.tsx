import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { useTranslation } from 'react-i18next'

const links = [
  ['/', 'home'], ['/story', 'story'], ['/about', 'about'], ['/activities', 'activities'], ['/events', 'events'], ['/team', 'team'], ['/join', 'join'],
] as const

export default function Navbar() {
  const { t, i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const isArabic = i18n.language === 'ar'

  async function toggleLanguage() {
    const next = isArabic ? 'en' : 'ar'
    await i18n.changeLanguage(next)
    window.localStorage.setItem('hacktivators-language', next)
    document.documentElement.lang = next
    document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr'
  }

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="nav-inner container">
        <Link to="/" className="brand-lockup" aria-label="HACKTIVATORS home" onClick={() => setOpen(false)}>
          <img src="/assets/hacktivators-emblem.png" alt="" />
          <span className="brand-divider" aria-hidden="true" />
          <span className="brand-wordmark"><span className="brand-wordmark-name">{Array.from('HACKTIVATORS').map((letter, index) => <span className="brand-letter" key={`${letter}-${index}`} style={{ animationDelay: `${index * 42}ms` }}>{letter}</span>)}</span><span className="brand-wordmark-tagline">INNOVATION · TECHNOLOGY · IMPACT</span></span>
        </Link>
        <nav className={`desktop-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">
          {links.map(([path, key]) => (
            <NavLink key={path} to={path} onClick={() => setOpen(false)} end={path === '/'} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              {t(`nav.${key}`)}
            </NavLink>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="language-switch" onClick={toggleLanguage} aria-label="Switch language">
            <span className={!isArabic ? 'is-current' : ''}>EN</span><i /> <span className={isArabic ? 'is-current' : ''}>عربي</span>
          </button>
          <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(v => !v)}>
            <span /><span />
          </button>
        </div>
      </div>
      {open && <button className="nav-scrim" aria-label="Close menu" onClick={() => setOpen(false)} />}
      <span className="header-route-indicator" key={location.pathname} />
    </header>
  )
}

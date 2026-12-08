import { Outlet, useLocation } from 'react-router'
import Navbar from './Navbar'
import Footer from './Footer'
import AmbientUniverse from './AmbientUniverse'

export default function SiteLayout() {
  const location = useLocation()
  const showAmbientUniverse = location.pathname !== '/' && location.pathname !== '/story'

  return (
    <div className={`site-shell ${location.pathname === '/' ? 'is-home' : ''}`}>
      {showAmbientUniverse && <AmbientUniverse />}
      <Navbar />
      <main id="main-content"><Outlet /></main>
      <Footer />
    </div>
  )
}

import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import { useTranslation } from 'react-i18next'
import SiteLayout from '../components/SiteLayout'
import HomePage from '../features/home/HomePage'
import StoryPage from '../features/story/StoryPage'
import AboutPage from '../features/about/AboutPage'
import ActivitiesPage from '../features/activities/ActivitiesPage'
import TeamPage from '../features/team/TeamPage'
import LearningPage from '../features/learning/LearningPage'
import OpportunitiesPage from '../features/opportunities/OpportunitiesPage'
import JoinPage from '../features/join/JoinPage'
import EventsPage from '../features/events/EventsPage'

function RouteEffects() {
  const location = useLocation()
  const { i18n } = useTranslation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
    document.documentElement.lang = i18n.language
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr'
  }, [location.pathname, i18n.language])
  return null
}

export default function App() {
  return (
    <>
      <RouteEffects />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/story" element={<StoryPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/activities" element={<ActivitiesPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/learning" element={<LearningPage />} />
          <Route path="/opportunities" element={<OpportunitiesPage />} />
          <Route path="/join" element={<JoinPage />} />
          <Route path="*" element={<HomePage />} />
        </Route>
      </Routes>
    </>
  )
}

import { lazy, Suspense, useEffect, useRef } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import LoadingSpinner from '../ui/LoadingSpinner'
import { trackEvent } from '../../utils/tracker'

// Lazy load pages for code splitting
const Home = lazy(() => import('../../pages/Home'))
const Projects = lazy(() => import('../../pages/Projects'))
const Contact = lazy(() => import('../../pages/Contact'))
const Resume = lazy(() => import('../../pages/Resume'))

function AppRoutes() {
  const location = useLocation()
  const lastTrackedPath = useRef(null)

  useEffect(() => {
    if (lastTrackedPath.current === location.pathname) return

    lastTrackedPath.current = location.pathname
    trackEvent('page_view')
  }, [location.pathname])

  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/resume" element={<Resume />} />
      </Routes>
    </Suspense>
  )
}

export default AppRoutes;
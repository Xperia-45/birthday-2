import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { NavBar } from './components/layout/NavBar'
import { Footer } from './components/layout/Footer'
import { MusicProvider } from './components/layout/MusicProvider'
import { ConfettiHost, Petals, TrailHearts } from './components/fx/Atmosphere'
import Home from './pages/Home'
import Celebration from './pages/Celebration'
import Letter from './pages/Letter'
import Surprise from './pages/Surprise'
import Reasons from './pages/Reasons'
import MakeAWish from './pages/MakeAWish'
import TenWishes from './pages/TenWishes'
import Finale from './pages/Finale'
import NotFound from './pages/NotFound'

const TITLES: Record<string, string> = {
  '/': 'Happy Birthday, Abantika ♡',
  '/celebration': 'Let’s celebrate — Abantika turns 18',
  '/letter': 'A letter in silver ink — for Abantika',
  '/surprise': 'A little envelope for you — for Abantika',
  '/reasons': 'Reasons you’re special — for Abantika',
  '/make-a-wish': 'Make a wish, Abantika 🎂',
  '/wishes': '10 Things I Wish for You ✨',
  '/finale': 'Keep smiling, Abantika ♡',
}

/** Scroll to the top and set a per-page title whenever the route changes. */
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    document.title = TITLES[pathname] ?? 'Happy Birthday, Abantika ♡'
  }, [pathname])
  return null
}

/** Splits the pathname so each route gets its own enter/exit animation. */
function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        className="page-shell"
        initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
        transition={{ duration: 0.42, ease: [0.22, 0.61, 0.36, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/celebration" element={<Celebration />} />
          <Route path="/letter" element={<Letter />} />
          <Route path="/surprise" element={<Surprise />} />
          <Route path="/reasons" element={<Reasons />} />
          <Route path="/make-a-wish" element={<MakeAWish />} />
          <Route path="/wishes" element={<TenWishes />} />
          <Route path="/finale" element={<Finale />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <MusicProvider>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollToTop />
      <NavBar />
      <main id="main">
        <AnimatedRoutes />
      </main>
      <ConfettiHost />
      <TrailHearts />
      {/* one persistent, very soft petal layer for the whole site */}
      <div className="global-petals" aria-hidden="true">
        <Petals density="soft" kind="mixed" count={9} />
      </div>
      <noscript>
        <p style={{ padding: 24, textAlign: 'center' }}>
          This little birthday website needs JavaScript to bloom. Please enable it and{' '}
          <Link to="/">come back home</Link>.
        </p>
      </noscript>
    </MusicProvider>
  )
}

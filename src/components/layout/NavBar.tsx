import { useEffect, useId, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { MusicPlayer } from './MusicProvider'
import { HeartShape, Sparkle } from '../deco/Art'

export type NavItem = {
  to: string
  label: string
  glyph: string
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Home', glyph: '❀' },
  { to: '/celebration', label: 'Celebration', glyph: '🎈' },
  { to: '/letter', label: 'Letter', glyph: '✉' },
  { to: '/surprise', label: 'Surprise', glyph: '💌' },
  { to: '/reasons', label: 'Reasons', glyph: '✦' },
  { to: '/wishes', label: 'Wishes', glyph: '🌷' },
  { to: '/finale', label: 'Finale', glyph: '♡' },
]

export function NavBar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const menuId = useId().replace(/:/g, '')

  // close the drawer on navigation
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="nav">
      <div className="nav__inner shell">
        <Link to="/" className="brand" aria-label="Abantika's birthday — back to home">
          <span className="brand__mark" aria-hidden="true">
            <HeartShape fill="currentColor" />
          </span>
          <span className="brand__text">
            <span className="brand__name">Abantika</span>
            <span className="brand__sub">turns eighteen</span>
          </span>
        </Link>

        <nav className="nav__links" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}
            >
              <span aria-hidden="true" className="nav__glyph">
                {item.glyph}
              </span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="nav__tools">
          <MusicPlayer />
          <button
            type="button"
            className={`nav__burger ${open ? 'is-open' : ''}`}
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="nav-drawer"
            id={menuId}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <motion.nav
              className="nav-drawer__panel"
              aria-label="Mobile navigation"
              initial={{ y: -24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 0.61, 0.36, 1] }}
            >
              <p className="nav-drawer__title">
                <Sparkle style={{ width: 14, height: 14 }} fill="#d3a45e" />
                Where to next?
              </p>
              <ul>
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) => `nav-drawer__link ${isActive ? 'is-active' : ''}`}
                    >
                      <span className="nav-drawer__glyph" aria-hidden="true">
                        {item.glyph}
                      </span>
                      {item.label}
                      <span className="nav-drawer__chev" aria-hidden="true">
                        →
                      </span>
                    </NavLink>
                  </li>
                ))}
              </ul>
              <div className="nav-drawer__foot">
                <MusicPlayer />
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

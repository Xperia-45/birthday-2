import { Link, useLocation } from 'react-router-dom'
import { NAV_ITEMS } from './NavBar'
import { Sparkle } from '../deco/Art'

export function Footer() {
  const { pathname } = useLocation()
  const idx = NAV_ITEMS.findIndex((n) => n.to === pathname)
  const next = NAV_ITEMS[(idx + 1) % NAV_ITEMS.length]
  const showNext = idx !== -1 && NAV_ITEMS.length > 1

  return (
    <footer className="footer">
      {showNext && (
        <div className="footer__next-wrap">
          <Link to={next.to} className="footer__next">
            <span className="footer__next-label">Next</span>
            <span className="footer__next-title">
              {next.label}
              <span aria-hidden="true"> →</span>
            </span>
          </Link>
        </div>
      )}
      <div className="footer__bar">
        <p className="footer__credit">
          <Sparkle style={{ width: 12, height: 12 }} fill="#d3a45e" />
          Presented by <strong>Subhadip</strong>
          <span className="footer__dot" aria-hidden="true">·</span>
          For Abantika&rsquo;s 18th, 21 December
        </p>
        <p className="footer__made">Made with love, petals &amp; a little bit of HTML ♡</p>
      </div>
    </footer>
  )
}

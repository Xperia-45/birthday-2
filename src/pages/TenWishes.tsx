import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Divider, Sparkle } from '../components/deco/Art'
import { Petals } from '../components/fx/Atmosphere'

const WISHES = [
  { n: 1, text: 'Endless reasons to smile. 😊', tone: 'rose' },
  { n: 2, text: 'Laughter that makes your cheeks hurt. 💗', tone: 'blush' },
  { n: 3, text: 'Friends who always stand beside you. 🫶', tone: 'peach' },
  { n: 4, text: 'The courage to chase every dream. 🌟', tone: 'gold' },
  { n: 5, text: 'Peace on the difficult days. 🦋', tone: 'lavender' },
  { n: 6, text: 'Little surprises that make you happy. 🎁', tone: 'cherry' },
  { n: 7, text: "Beautiful memories you'll treasure. 📸", tone: 'sunset' },
  { n: 8, text: 'New adventures and lovely places. 🌷', tone: 'garden' },
  { n: 9, text: 'Success in everything you work for. ✨', tone: 'gold' },
  { n: 10, text: 'A year that treats you kindly. 💐', tone: 'rose' },
]

export default function TenWishes() {
  return (
    <div className="page ten-page">
      <div className="ten-page__bg" aria-hidden="true">
        <Petals density="medium" kind="petals" count={14} />
      </div>

      <div className="shell">
        <header className="page-head center">
          <p className="kicker">Chapter six</p>
          <h1 className="display page-head__title">
            10 Things I Wish <em>for You</em> ✨
          </h1>
          <Divider />
          <p className="lede page-head__sub">
            Ten small prayers, folded up like notes and tucked into your year ahead.
          </p>
        </header>

        <ol className="wish-list">
          {WISHES.map((w, i) => (
            <motion.li
              key={w.n}
              className={`wish-note wish-note--${w.tone}`}
              initial={{ opacity: 0, y: 30, rotate: i % 2 ? 1.6 : -1.6 }}
              whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 0.7 : -0.7 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.22, 0.61, 0.36, 1] }}
              whileHover={{ y: -7, rotate: 0, transition: { duration: 0.3 } }}
            >
              <span className="wish-note__num" aria-hidden="true">
                {String(w.n).padStart(2, '0')}
              </span>
              <span className="wish-note__text">{w.text}</span>
              <Sparkle className="wish-note__spark" style={{ width: 13, height: 13 }} fill="currentColor" />
            </motion.li>
          ))}
        </ol>

        <div className="ten-footer">
          <p className="ten-footer__line">
            Ten is never enough, honestly. But it&rsquo;s a start.
          </p>
          <Link to="/finale" className="btn btn--gold">
            One last thing →
          </Link>
        </div>
      </div>
    </div>
  )
}

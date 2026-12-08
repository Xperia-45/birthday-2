import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Divider, Sparkle } from '../components/deco/Art'
import { Petals } from '../components/fx/Atmosphere'

const REASONS = [
  {
    n: 'i',
    text: 'Your smile can brighten an ordinary day ☀️',
    tone: 'sun',
    art: (
      <svg viewBox="0 0 120 120" aria-hidden="true" className="reason-card__art">
        <defs>
          <radialGradient id="rsun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff3c9" />
            <stop offset="60%" stopColor="#f8cf8a" />
            <stop offset="100%" stopColor="#e5a860" />
          </radialGradient>
        </defs>
        {Array.from({ length: 12 }).map((_, i) => (
          <rect
            key={i}
            x="58.5"
            y="2"
            width="3"
            height="16"
            rx="1.6"
            fill="#e9b877"
            transform={`rotate(${i * 30} 60 60)`}
            opacity="0.85"
          />
        ))}
        <circle cx="60" cy="60" r="26" fill="url(#rsun)" />
        <circle cx="51" cy="56" r="3" fill="#8a5a2a" />
        <circle cx="69" cy="56" r="3" fill="#8a5a2a" />
        <path d="M50 66c6 7 14 7 20 0" stroke="#8a5a2a" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <circle cx="44" cy="64" r="4" fill="#f2a08e" opacity="0.6" />
        <circle cx="76" cy="64" r="4" fill="#f2a08e" opacity="0.6" />
      </svg>
    ),
  },
  {
    n: 'ii',
    text: 'You make people feel appreciated 💗',
    tone: 'blush',
    art: (
      <svg viewBox="0 0 120 120" aria-hidden="true" className="reason-card__art">
        <defs>
          <linearGradient id="rheart" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffb3c6" />
            <stop offset="100%" stopColor="#d75a78" />
          </linearGradient>
        </defs>
        <g transform="translate(60 62)">
          <path
            d="M0 30C0 30-30 12-30-8c0-11 9-18 17-18 6 0 11 3 13 8 2-5 7-8 13-8 8 0 17 7 17 18 0 20-30 38-30 38Z"
            fill="url(#rheart)"
          />
          <path d="M-18-8c0-6 4-10 9-10" stroke="#fff" strokeOpacity="0.65" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d="M-6 44c-8 6-16 4-20 0" stroke="#f3bcc9" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
        <circle cx="26" cy="30" r="3" fill="#f2a4b8" />
        <circle cx="96" cy="42" r="4" fill="#f6c6d4" />
        <circle cx="90" cy="88" r="2.6" fill="#e9a0b4" />
      </svg>
    ),
  },
  {
    n: 'iii',
    text: 'Your kindness matters more than you know 🌷',
    tone: 'garden',
    art: (
      <svg viewBox="0 0 120 120" aria-hidden="true" className="reason-card__art">
        <path d="M60 108V52" stroke="#86a489" strokeWidth="3" strokeLinecap="round" />
        <path d="M60 86c-14 0-22-8-24-18 12-2 22 6 24 18Zm0-12c14 0 22-8 24-18-12-2-22 6-24 18Z" fill="#9dbba0" />
        <g transform="translate(60 40)">
          <path d="M0-26c10 0 16 7 14 16-2 10-10 16-14 20-4-4-12-10-14-20-2-9 4-16 14-16Z" fill="#f3a4b8" />
          <path d="M0-26c0 8 0 16 0 26" stroke="#d4738f" strokeWidth="1.6" opacity="0.6" />
          <path d="M-8-8c3-6 8-8 8-10" stroke="#fff" strokeOpacity="0.5" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
      </svg>
    ),
  },
  {
    n: 'iv',
    text: 'You deserve good things and happy moments ✨',
    tone: 'lavender',
    art: (
      <svg viewBox="0 0 120 120" aria-hidden="true" className="reason-card__art">
        <defs>
          <linearGradient id="rstars" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f6e3b8" />
            <stop offset="100%" stopColor="#c9a468" />
          </linearGradient>
        </defs>
        {[
          [60, 44, 26],
          [30, 76, 13],
          [92, 70, 10],
          [76, 96, 7],
        ].map(([cx, cy, r], i) => (
          <path
            key={i}
            d={`M${cx} ${cy - r}c${r * 0.16} ${r * 0.68} ${r * 0.52} ${r * 0.84} ${r} ${r}c-${r * 0.48} ${r * 0.16}-${r * 0.84} ${r * 0.32}-${r} ${r}c-${r * 0.16}-${r * 0.68}-${r * 0.52}-${r * 0.84}-${r}-${r}c${r * 0.48}-${r * 0.16} ${r * 0.84}-${r * 0.32} ${r}-${r}Z`}
            fill="url(#rstars)"
          />
        ))}
      </svg>
    ),
  },
  {
    n: 'v',
    text: 'Your presence makes a difference ♡',
    tone: 'peach',
    art: (
      <svg viewBox="0 0 120 120" aria-hidden="true" className="reason-card__art">
        <defs>
          <linearGradient id="rmoon" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff4e2" />
            <stop offset="100%" stopColor="#f0c9a6" />
          </linearGradient>
        </defs>
        <path d="M70 24a38 38 0 1 0 0 72A44 44 0 0 1 70 24Z" fill="url(#rmoon)" />
        <circle cx="44" cy="46" r="3.4" fill="#ecc5a6" opacity="0.7" />
        <circle cx="38" cy="66" r="4.6" fill="#ecc5a6" opacity="0.6" />
        <circle cx="50" cy="80" r="2.6" fill="#ecc5a6" opacity="0.7" />
        <circle cx="88" cy="34" r="2.4" fill="#e6b98f" />
        <circle cx="96" cy="62" r="1.8" fill="#e6b98f" />
        <circle cx="84" cy="90" r="2.2" fill="#e6b98f" />
      </svg>
    ),
  },
  {
    n: 'vi',
    text: "There's something lovely about being you 🦋",
    tone: 'sky',
    art: (
      <svg viewBox="0 0 120 110" aria-hidden="true" className="reason-card__art">
        <defs>
          <linearGradient id="rbfly" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f3c6dd" />
            <stop offset="55%" stopColor="#cdb4ea" />
            <stop offset="100%" stopColor="#a9a0e0" />
          </linearGradient>
        </defs>
        <g fill="url(#rbfly)" stroke="#9b86bf" strokeWidth="0.9" strokeOpacity="0.5">
          <path d="M56 52C42 24 16 12 8 26 0 40 18 56 52 58Z" />
          <path d="M64 52c14-28 40-40 48-26 8 14-10 30-44 32Z" />
          <path d="M55 58C38 62 26 80 34 90c8 10 22-10 24-28Z" />
          <path d="M65 58c17 4 29 22 21 32-8 10-22-10-24-28Z" />
        </g>
        <path d="M60 48v34" stroke="#6f5a91" strokeWidth="3.4" strokeLinecap="round" />
        <circle cx="60" cy="46" r="4" fill="#7d6a9e" />
        <path d="M58 42c-6-8-10-10-14-11M62 42c6-8 10-10 14-11" stroke="#7d6a9e" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </svg>
    ),
  },
]

export default function Reasons() {
  return (
    <div className="page reasons-page">
      <div className="reasons-page__bg" aria-hidden="true">
        <Petals density="soft" kind="petals" count={10} />
      </div>

      <div className="shell">
        <header className="page-head center">
          <p className="kicker">Chapter four</p>
          <h1 className="display page-head__title">
            Reasons you&rsquo;re <em>special</em>
          </h1>
          <Divider />
          <p className="lede page-head__sub">A few reminders for your birthday.</p>
        </header>

        <ul className="reasons-grid">
          {REASONS.map((r, i) => (
            <motion.li
              key={r.n}
              className={`reason-card reason-card--${r.tone}`}
              initial={{ opacity: 0, y: 32, rotate: i % 2 ? 1.4 : -1.4 }}
              whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 0.5 : -0.5 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.1, ease: [0.22, 0.61, 0.36, 1] }}
              whileHover={{ y: -8, rotate: 0, transition: { duration: 0.32 } }}
            >
              <span className="reason-card__num" aria-hidden="true">
                {r.n}
              </span>
              <span className="reason-card__art-wrap">{r.art}</span>
              <span className="reason-card__text">{r.text}</span>
              <Sparkle className="reason-card__spark" style={{ width: 14, height: 14 }} fill="currentColor" />
            </motion.li>
          ))}
        </ul>

        <div className="reasons-footer">
          <p className="reasons-footer__script">and about a hundred more I didn&rsquo;t have room for&hellip;</p>
          <Link to="/make-a-wish" className="btn">
            Now, make a wish
          </Link>
        </div>
      </div>
    </div>
  )
}

import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Butterfly,
  Divider,
  HeartShape,
  Peony,
  RoseBud,
  Sparkle,
  Sprig,
} from '../components/deco/Art'
import { CardGlyph, type GlyphName } from '../components/deco/Glyphs'
import { FloatingBalloons, Petals, SparkleField } from '../components/fx/Atmosphere'
import { useCountdown } from '../lib/useCountdown'
import { fireConfetti } from '../lib/confetti'

type Experience = {
  to: string
  glyph: GlyphName
  index: string
  title: string
  blurb: string
  tone: string
}

const EXPERIENCES: Experience[] = [
  {
    to: '/celebration',
    glyph: 'balloon',
    index: '01',
    title: 'The Celebration',
    blurb: 'Balloons to pop, confetti to set off and a room full of hearts.',
    tone: 'rose',
  },
  {
    to: '/letter',
    glyph: 'letter',
    index: '02',
    title: 'A Personal Letter',
    blurb: 'Written in silver ink, just for you. Take your time with this one.',
    tone: 'silver',
  },
  {
    to: '/surprise',
    glyph: 'envelope',
    index: '03',
    title: 'The Secret Envelope',
    blurb: 'One small thing I never quite said out loud. Tap to open.',
    tone: 'lavender',
  },
  {
    to: '/reasons',
    glyph: 'sparkle',
    index: '04',
    title: 'Six Reasons',
    blurb: 'A few reminders of what makes you, unmistakably you.',
    tone: 'peach',
  },
  {
    to: '/make-a-wish',
    glyph: 'cake',
    index: '05',
    title: 'Make a Wish',
    blurb: 'Three candles. One breath. Something lovely is waiting.',
    tone: 'gold',
  },
  {
    to: '/wishes',
    glyph: 'tulip',
    index: '06',
    title: 'Ten Wishes',
    blurb: 'Ten things I hope this brand new year brings your way.',
    tone: 'blush',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.06 * i, ease: [0.22, 0.61, 0.36, 1] as const },
  }),
}

export default function Home() {
  const c = useCountdown()

  // a gentle burst of confetti the first time the homepage appears
  useEffect(() => {
    const t = window.setTimeout(
      () => fireConfetti({ count: 50, power: 640, corners: false, origin: { x: 0.5, y: 0.2 } }),
      900,
    )
    return () => window.clearTimeout(t)
  }, [])

  return (
    <div className="home">
      {/* ---------------------------------------------------------- hero */}
      <section className="hero" aria-labelledby="hero-title">
        <FloatingBalloons className="hero__balloons" />
        <Petals className="hero__petals" density="rich" kind="mixed" />
        <SparkleField count={18} className="hero__sparkles" />

        <div className="hero__glow hero__glow--a" aria-hidden="true" />
        <div className="hero__glow hero__glow--b" aria-hidden="true" />

        <div className="shell hero__inner">
          <motion.div
            className="hero__art hero__art--left"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.8, rotate: -12 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <Peony className="hero__peony" />
            <Sprig className="hero__sprig hero__sprig--a" />
            <RoseBud className="hero__bud" />
          </motion.div>

          <motion.div
            className="hero__art hero__art--right"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.8, rotate: 12 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <Peony className="hero__peony hero__peony--sm" />
            <Sprig className="hero__sprig hero__sprig--b" />
            <Butterfly className="hero__butterfly" />
          </motion.div>

          <motion.p
            className="kicker hero__kicker"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
          >
            A little something for you
          </motion.p>

          <motion.h1
            id="hero-title"
            className="hero__title"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
          >
            <span className="hero__title-small">Happy Birthday,</span>
            <span className="hero__name">
              Abantika
              <span className="hero__bang" aria-hidden="true">
                !
              </span>
              <svg className="hero__underline" viewBox="0 0 320 22" aria-hidden="true" preserveAspectRatio="none">
                <path
                  d="M3 15C58 6 132 3 187 6c42 2 90 6 130 2"
                  fill="none"
                  stroke="url(#heroUnd)"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="heroUnd" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#f0d9a8" stopOpacity="0" />
                    <stop offset="30%" stopColor="#d3a45e" />
                    <stop offset="70%" stopColor="#e9788f" />
                    <stop offset="100%" stopColor="#f0d9a8" stopOpacity="0" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </motion.h1>

          <motion.div
            className="hero__note"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
          >
            <span className="hero__quote" aria-hidden="true">
              &ldquo;
            </span>
            <p>
              I hope today brings you a little extra happiness, lots of laughter, and memories
              you&rsquo;ll want to keep forever.
            </p>
            <p className="hero__note-second">
              I&rsquo;ve made a few little surprises, just for you.{' '}
              <span className="hero__heart" aria-hidden="true">
                ♡
              </span>
            </p>
          </motion.div>

          <motion.div
            className="hero__meta"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
          >
            <div className="hero__badge">
              <span className="hero__badge-num">18</span>
              <span className="hero__badge-txt">
                eighteenth
                <br />
                birthday
              </span>
            </div>
            <div className="hero__date">
              <span className="hero__date-day">21</span>
              <span className="hero__date-rest">
                December
                <br />
                <em>a Monday, this year</em>
              </span>
            </div>
          </motion.div>

          <motion.div
            className="hero__cta"
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
          >
            <Link to="/celebration" className="btn">
              Start the celebration
            </Link>
            <Link to="/letter" className="btn btn--ghost">
              Read the letter
            </Link>
          </motion.div>

          <motion.p
            className="hero__signoff"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.9 }}
          >
            with love,
            <span className="script hero__signoff-name">Subhadip</span>
          </motion.p>
        </div>

        <div className="hero__scroll" aria-hidden="true">
          <span />
        </div>
      </section>

      {/* -------------------------------------------------- countdown strip */}
      <section className="countdown" aria-labelledby="countdown-title">
        <div className="shell countdown__inner">
          <div className="countdown__head">
            <p className="kicker">The date</p>
            <h2 id="countdown-title" className="countdown__title">
              {c.phase === 'before' && (
                <>
                  {c.days} {c.days === 1 ? 'sleep' : 'sleeps'} until her{' '}
                  <em>big day</em>
                </>
              )}
              {c.phase === 'today' && (
                <>
                  Today is the day.{' '}
                  <em>Happy birthday, Abantika!</em>
                </>
              )}
              {c.phase === 'after' && (
                <>
                  Eighteen looks <em>good on you</em>
                </>
              )}
            </h2>
            <p className="countdown__sub">
              21 December · turning 18
              <span className="countdown__dot" aria-hidden="true" />
              keep this page open and watch it tick
            </p>
          </div>

          <div
            className="countdown__grid"
            role="timer"
            aria-live="off"
            aria-label="Time remaining until 21 December"
          >
            {[
              ['days', c.days],
              ['hours', c.hours],
              ['minutes', c.minutes],
              ['seconds', c.seconds],
            ].map(([label, value]) => (
              <div className="flip" key={String(label)}>
                <div className="flip__card">
                  <span className="flip__num">{String(value).padStart(2, '0')}</span>
                  <span className="flip__shine" aria-hidden="true" />
                </div>
                <span className="flip__label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------- navigation cards */}
      <section className="gateway" aria-labelledby="gateway-title">
        <div className="shell">
          <header className="gateway__head">
            <p className="kicker">Six little surprises</p>
            <h2 id="gateway-title" className="display gateway__title">
              Everything I made <em>for you</em>
            </h2>
            <Divider />
            <p className="lede gateway__sub">
              There is no right order — wander through them however you like. Each one opens on
              its own, and you can always come back home.
            </p>
          </header>

          <ul className="cards-grid">
            {EXPERIENCES.map((item, i) => (
              <motion.li
                key={item.to}
                className={`wcard wcard--${item.tone}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.22, 0.61, 0.36, 1] }}
              >
                <Link to={item.to} className="wcard__link">
                  <span className="wcard__index">{item.index}</span>
                  <span className="wcard__glyph" aria-hidden="true">
                    <CardGlyph name={item.glyph} />
                  </span>
                  <span className="wcard__title">{item.title}</span>
                  <span className="wcard__blurb">{item.blurb}</span>
                  <span className="wcard__go">
                    Open
                    <span aria-hidden="true">→</span>
                  </span>
                  <span className="wcard__bling" aria-hidden="true" />
                </Link>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------ love note */}
      <section className="home-note" aria-label="A note from Subhadip">
        <div className="shell home-note__inner">
          <Sparkle className="home-note__spark" style={{ width: 22, height: 22 }} fill="#d3a45e" />
          <HeartShape className="home-note__heart" fill="#f3bcc9" />
          <blockquote className="home-note__quote">
            <p>&ldquo;Some people just make the world softer by being in it.&rdquo;</p>
            <cite>— and you are one of them.</cite>
          </blockquote>
          <div className="home-note__line" aria-hidden="true" />
          <p className="home-note__sign">
            Happy eighteenth, Abantika. Go{" "}
            <Link to="/finale" className="home-note__inline">
              see how it ends
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  )
}

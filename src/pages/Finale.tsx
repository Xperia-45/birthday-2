import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Butterfly,
  HeartShape,
  Peony,
  RoseBud,
  Sparkle,
  Sprig,
} from '../components/deco/Art'
import { FloatingBalloons, Petals, SparkleField } from '../components/fx/Atmosphere'
import { fireConfetti } from '../lib/confetti'

const MESSAGE =
  'No matter what this new year brings, I hope life always gives you reasons to smile. You deserve a world full of happiness, today and every day.'
const MESSAGE_2 = 'Enjoy every little moment of your day!'

export default function Finale() {
  useEffect(() => {
    const t1 = window.setTimeout(() => fireConfetti({ count: 120, power: 900 }), 500)
    const t2 = window.setTimeout(() => fireConfetti({ count: 80, power: 720 }), 1700)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [])

  return (
    <div className="page finale-page">
      <div className="finale-page__bg" aria-hidden="true">
        <SparkleField count={26} />
        <Petals density="rich" kind="mixed" count={22} />
        <FloatingBalloons className="finale-page__balloons" />
        <span className="finale-page__aurora finale-page__aurora--a" />
        <span className="finale-page__aurora finale-page__aurora--b" />
        <span className="finale-page__aurora finale-page__aurora--c" />
      </div>

      <div className="shell finale">
        <motion.div
          className="finale__crest"
          initial={{ opacity: 0, scale: 0.7, rotate: -14 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: [0.22, 0.61, 0.36, 1] }}
          aria-hidden="true"
        >
          <Peony className="finale__peony finale__peony--l" />
          <Peony className="finale__peony finale__peony--r" />
          <Sprig className="finale__sprig finale__sprig--l" />
          <Sprig className="finale__sprig finale__sprig--r" />
          <RoseBud className="finale__bud" />
        </motion.div>

        <motion.p
          className="kicker finale__kicker"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.8 }}
        >
          The last page, and the best part
        </motion.p>

        <motion.h1
          className="finale__title"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.9 }}
        >
          Keep smiling, <span className="finale__title-name">Abantika</span>{' '}
          <span className="finale__title-heart" aria-hidden="true">
            ♡
          </span>
        </motion.h1>

        <motion.div
          className="finale__card"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.9 }}
        >
          <span className="finale__card-corner finale__card-corner--tl" aria-hidden="true">
            <Sprig />
          </span>
          <span className="finale__card-corner finale__card-corner--br" aria-hidden="true">
            <Sprig />
          </span>
          <p className="finale__message">{MESSAGE}</p>
          <p className="finale__message finale__message--second">{MESSAGE_2}</p>
          <p className="finale__bouquet" aria-label="bouquet">
            💐💐
          </p>
          <div className="finale__sign">
            <p className="finale__sign-off">With love,</p>
            <p className="finale__sign-name">Someone Who Loves You 🌸</p>
          </div>
        </motion.div>

        <motion.div
          className="finale__credit"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 1 }}
        >
          <span className="finale__credit-line" aria-hidden="true" />
          <p>
            Presented by <strong>Subhadip</strong>
          </p>
          <span className="finale__credit-line" aria-hidden="true" />
        </motion.div>

        <motion.div
          className="finale__cta"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 0.8 }}
        >
          <button
            type="button"
            className="btn btn--gold"
            onClick={() => fireConfetti({ count: 160, power: 1000 })}
          >
            One more celebration 🎉
          </button>
          <Link to="/" className="btn btn--ghost">
            Start again from the top
          </Link>
        </motion.div>

        <motion.div
          className="finale__hearts"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          {Array.from({ length: 7 }).map((_, i) => (
            <HeartShape
              key={i}
              fill={['#e9788f', '#f3bcc9', '#d3a45e', '#cbb9ea'][i % 4]}
              style={{ animationDelay: `${i * 0.5}s`, animationDuration: `${5 + i * 0.6}s` }}
            />
          ))}
        </motion.div>

        <motion.div
          className="finale__butterfly"
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 1.2 }}
        >
          <Butterfly />
        </motion.div>

        <p className="finale__footnote">
          <Sparkle style={{ width: 12, height: 12 }} fill="#d3a45e" />
          happy eighteenth, from the bottom of my heart
          <Sparkle style={{ width: 12, height: 12 }} fill="#d3a45e" />
        </p>
      </div>
    </div>
  )
}

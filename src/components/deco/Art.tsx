import { useId } from 'react'

/**
 * Hand-authored decorative SVG art. Everything is drawn in-house so the site
 * ships with zero external images, works offline and can be tinted freely.
 */

type ArtProps = {
  className?: string
  style?: React.CSSProperties
  opacity?: number
}

/* ----------------------------------------------------------------- Peony */
export function Peony({ className, style }: ArtProps) {
  const id = useId().replace(/:/g, '')
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 120 120"
      role="presentation"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={`pa${id}`} cx="50%" cy="42%" r="62%">
          <stop offset="0%" stopColor="#fff3f5" />
          <stop offset="52%" stopColor="#ffc9d6" />
          <stop offset="100%" stopColor="#ee8fa8" />
        </radialGradient>
        <radialGradient id={`pb${id}`} cx="50%" cy="60%" r="60%">
          <stop offset="0%" stopColor="#ffe6ec" />
          <stop offset="100%" stopColor="#f4a4b8" />
        </radialGradient>
        <linearGradient id={`pc${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e47a94" />
          <stop offset="100%" stopColor="#b8506e" />
        </linearGradient>
      </defs>
      <g transform="translate(60 62)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => (
          <ellipse
            key={a}
            cx="0"
            cy="-27"
            rx={i % 2 ? 15 : 19}
            ry={i % 2 ? 21 : 25}
            fill={`url(#pa${id})`}
            opacity="0.95"
            transform={`rotate(${a})`}
          />
        ))}
        {[22, 82, 142, 202, 262, 322].map((a) => (
          <ellipse
            key={a}
            cx="0"
            cy="-15"
            rx="10"
            ry="15"
            fill={`url(#pb${id})`}
            transform={`rotate(${a})`}
          />
        ))}
        <circle r="9" fill={`url(#pc${id})`} opacity="0.9" />
        <circle r="4.6" fill="#f7dcb6" />
        {[0, 72, 144, 216, 288].map((a) => (
          <circle key={a} r="1.5" fill="#c98d54" transform={`rotate(${a}) translate(0 -6.4)`} />
        ))}
      </g>
    </svg>
  )
}

/* ------------------------------------------------------------ Eucalyptus */
export function Sprig({ className, style }: ArtProps) {
  const id = useId().replace(/:/g, '')
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 90 190"
      role="presentation"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`sg${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a9c3ab" />
          <stop offset="100%" stopColor="#7f9f8c" />
        </linearGradient>
      </defs>
      <path d="M45 186 C 42 130 40 70 46 8" fill="none" stroke="#8aa78f" strokeWidth="2" strokeLinecap="round" />
      {[
        [0, 26, -46],
        [1, 46, 44],
        [0, 70, -52],
        [1, 92, 50],
        [0, 114, -44],
        [1, 136, 42],
        [0, 158, -34],
      ].map(([side, y, rot], i) => (
        <ellipse
          key={i}
          cx={side ? 45 + 15 : 45 - 15}
          cy={y}
          rx="9"
          ry="17"
          fill={`url(#sg${id})`}
          transform={`rotate(${rot} ${side ? 45 + 15 : 45 - 15} ${y})`}
          opacity="0.92"
        />
      ))}
    </svg>
  )
}

/* --------------------------------------------------------------- Rose bud */
export function RoseBud({ className, style }: ArtProps) {
  const id = useId().replace(/:/g, '')
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 80 130"
      role="presentation"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={`rb${id}`} cx="45%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#ffe3ea" />
          <stop offset="55%" stopColor="#f3a4b8" />
          <stop offset="100%" stopColor="#cf6d8b" />
        </radialGradient>
      </defs>
      <path d="M40 128 C 38 96 40 70 41 46" stroke="#7f9f8c" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M41 96 C 26 92 20 80 22 68 C 34 70 41 80 41 96 Z" fill="#8fae92" />
      <path d="M41 106 C 56 104 62 92 61 80 C 49 82 41 92 41 106 Z" fill="#a3bfa4" />
      <g transform="translate(41 36)">
        <path d="M0 -30 C 20 -30 30 -14 27 4 C 24 24 8 32 -4 28 C -18 24 -26 8 -22 -8 C -19 -22 -10 -30 0 -30 Z" fill={`url(#rb${id})`} />
        <path d="M-14 -4 C -6 -16 8 -18 16 -8 C 22 0 16 12 4 14 C -6 16 -16 8 -14 -4 Z" fill="#fbd0da" opacity="0.85" />
        <path d="M-8 2 C -2 -6 8 -6 12 1 C 14 7 6 12 -1 10 C -7 8 -10 6 -8 2 Z" fill="#e58aa4" opacity="0.8" />
      </g>
    </svg>
  )
}

/* -------------------------------------------------------------- Butterfly */
export function Butterfly({ className, style }: ArtProps) {
  const id = useId().replace(/:/g, '')
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 120 100"
      role="presentation"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`bf${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f6c6dd" />
          <stop offset="50%" stopColor="#d9b7ea" />
          <stop offset="100%" stopColor="#b9a3e6" />
        </linearGradient>
      </defs>
      <g fill={`url(#bf${id})`} stroke="#a98fc9" strokeWidth="0.8" strokeOpacity="0.55">
        <path d="M58 48 C 44 20 18 8 10 22 C 2 36 20 52 54 54 Z" />
        <path d="M62 48 C 76 20 102 8 110 22 C 118 36 100 52 66 54 Z" />
        <path d="M57 54 C 40 58 28 76 36 86 C 44 96 58 76 60 58 Z" />
        <path d="M63 54 C 80 58 92 76 84 86 C 76 96 62 76 60 58 Z" />
      </g>
      <path d="M60 44 L60 74" stroke="#7d6a92" strokeWidth="3" strokeLinecap="round" />
      <circle cx="60" cy="42" r="4" fill="#8d78a6" />
      <path d="M58 39 C 52 32 48 30 44 29" stroke="#8d78a6" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <path d="M62 39 C 68 32 72 30 76 29" stroke="#8d78a6" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <circle cx="30" cy="32" r="3.4" fill="#fff" opacity="0.55" />
      <circle cx="90" cy="32" r="3.4" fill="#fff" opacity="0.55" />
    </svg>
  )
}

/* ------------------------------------------------------------------- Bow */
export function Bow({ className, style }: ArtProps) {
  const id = useId().replace(/:/g, '')
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 120 80"
      role="presentation"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`bw${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f8c8d4" />
          <stop offset="100%" stopColor="#dd8ba3" />
        </linearGradient>
      </defs>
      <path d="M58 40 C 44 20 16 14 10 30 C 4 46 34 56 58 44 Z" fill={`url(#bw${id})`} />
      <path d="M62 40 C 76 20 104 14 110 30 C 116 46 86 56 62 44 Z" fill={`url(#bw${id})`} />
      <path d="M56 46 C 50 62 44 72 40 78 M64 46 C 70 62 76 72 80 78" stroke="#dd8ba3" strokeWidth="4" fill="none" strokeLinecap="round" />
      <rect x="52" y="34" width="16" height="14" rx="6" fill="#e897ac" />
      <path d="M56 38 h8" stroke="#fff" strokeOpacity="0.6" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

/* --------------------------------------------------------------- Sparkles */
export function Sparkle({ className, style, fill = 'currentColor' }: ArtProps & { fill?: string }) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 24" role="presentation" aria-hidden="true" focusable="false">
      <path
        d="M12 0 C 13 7 17 11 24 12 C 17 13 13 17 12 24 C 11 17 7 13 0 12 C 7 11 11 7 12 0 Z"
        fill={fill}
      />
    </svg>
  )
}

/* ---------------------------------------------------------------- Heart */
export function HeartShape({ className, style, fill = 'currentColor' }: ArtProps & { fill?: string }) {
  return (
    <svg className={className} style={style} viewBox="0 0 24 22" role="presentation" aria-hidden="true" focusable="false">
      <path
        d="M12 21 C 12 21 0.8 14.4 0.8 7.6 C 0.8 3.5 4 1 7 1 C 9.3 1 11 2.3 12 4.2 C 13 2.3 14.7 1 17 1 C 20 1 23.2 3.5 23.2 7.6 C 23.2 14.4 12 21 12 21 Z"
        fill={fill}
      />
    </svg>
  )
}

/* ---------------------------------------------------- Floral corner spray */
export function CornerSpray({ className, style }: ArtProps) {
  return (
    <div className={className} style={style} aria-hidden="true">
      <Peony className="spray-peony" />
      <Sprig className="spray-sprig spray-sprig--a" />
      <Sprig className="spray-sprig spray-sprig--b" />
      <RoseBud className="spray-bud" />
    </div>
  )
}

/* --------------------------------------------------------------- Bunting */
export function Bunting({ className, style }: ArtProps) {
  const flags = [
    ['#f7a8bb', '#d75a78'],
    ['#f6e3b8', '#d3a45e'],
    ['#d9c9f2', '#9a7ecf'],
    ['#ffd9bf', '#e79f70'],
    ['#fbd0da', '#c94f70'],
    ['#e6dcf7', '#a98fc9'],
    ['#f7dfae', '#c1913f'],
  ]
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 600 70"
      preserveAspectRatio="none"
      role="presentation"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M0 6C100 30 200 30 300 18 400 6 500 12 600 6" fill="none" stroke="#d8b48b" strokeWidth="1.6" strokeLinecap="round" />
      {flags.map(([light, dark], i) => {
        const x = 20 + i * 84
        const yTop = 22 + Math.abs(3 - Math.abs(3 - i)) * 4
        return (
          <g key={i}>
            <path
              d={`M${x} ${yTop} L${x + 34} ${yTop + 4} L${x + 16} ${yTop + 46} Z`}
              fill={light}
            />
            <path
              d={`M${x + 17} ${yTop + 2} L${x + 34} ${yTop + 4} L${x + 16} ${yTop + 46} Z`}
              fill={dark}
              opacity="0.35"
            />
            <circle cx={x + 17} cy={yTop + 2} r="2.2" fill="#c79a52" />
          </g>
        )
      })}
    </svg>
  )
}

/* --------------------------------------------- Arched decorative divider */
export function Divider({ className }: { className?: string }) {
  return (
    <div className={`rule ${className ?? ''}`} aria-hidden="true">
      <Sparkle style={{ width: 16, height: 16 }} fill="currentColor" />
    </div>
  )
}

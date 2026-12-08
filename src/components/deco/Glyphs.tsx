import { useId } from 'react'

/**
 * Small hand-drawn glyphs for the navigation cards. Drawn as inline SVG so
 * they render identically on every OS (emoji glyphs are inconsistent and can
 * be missing entirely on some systems).
 */
export type GlyphName = 'balloon' | 'letter' | 'envelope' | 'sparkle' | 'cake' | 'tulip'

export function CardGlyph({ name }: { name: GlyphName }) {
  const id = useId().replace(/:/g, '')
  const common = { viewBox: '0 0 48 48', width: 38, height: 38, 'aria-hidden': true as const }

  switch (name) {
    case 'balloon':
      return (
        <svg {...common}>
          <defs>
            <radialGradient id={`cg-b${id}`} cx="36%" cy="28%" r="72%">
              <stop offset="0%" stopColor="#fff" stopOpacity="0.95" />
              <stop offset="30%" stopColor="#f891ac" />
              <stop offset="100%" stopColor="#c34568" />
            </radialGradient>
          </defs>
          <path d="M24 5c9.4 0 16 7.2 16 16.2 0 10.3-8 18-16 18s-16-7.7-16-18C8 12.2 14.6 5 24 5Z" fill={`url(#cg-b${id})`} />
          <path d="M24 39l-3 4.4h6L24 39Z" fill="#c34568" />
          <path d="M24 43.4c4 4-4 7 0 11" stroke="#c34568" strokeOpacity="0.6" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <ellipse cx="17" cy="16" rx="4" ry="6.5" fill="#fff" opacity="0.6" transform="rotate(-20 17 16)" />
        </svg>
      )
    case 'letter':
      return (
        <svg {...common}>
          <defs>
            <linearGradient id={`cg-l${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#76a7c8" />
              <stop offset="100%" stopColor="#3f6e93" />
            </linearGradient>
          </defs>
          <path d="M8 17c0-2.8 2.2-5 5-5h22c2.8 0 5 2.2 5 5v15c0 2.8-2.2 5-5 5H13c-2.8 0-5-2.2-5-5V17Z" fill="#fdf3ea" stroke={`url(#cg-l${id})`} strokeWidth="2.2" />
          <path d="M9.4 15.6 24 27.4l14.6-11.8" fill="none" stroke={`url(#cg-l${id})`} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9.6 35.6 19.4 24M38.4 35.6 28.6 24" stroke={`url(#cg-l${id})`} strokeWidth="1.7" strokeLinecap="round" opacity="0.8" />
        </svg>
      )
    case 'envelope':
      return (
        <svg {...common}>
          <defs>
            <linearGradient id={`cg-e${id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f9c6d8" />
              <stop offset="100%" stopColor="#c0708f" />
            </linearGradient>
          </defs>
          <path d="M7 16h34v19a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4V16Z" fill={`url(#cg-e${id})`} />
          <path d="M7 16 24 29 41 16" fill="none" stroke="#fff" strokeOpacity="0.75" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M24 31.5c-3.4-2.6-6-4.6-6-7a3 3 0 0 1 6-.6 3 3 0 0 1 6 .6c0 2.4-2.6 4.4-6 7Z" fill="#fff4f7" />
        </svg>
      )
    case 'sparkle':
      return (
        <svg {...common}>
          <defs>
            <linearGradient id={`cg-s${id}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f2d69a" />
              <stop offset="50%" stopColor="#d3a45e" />
              <stop offset="100%" stopColor="#a97c3a" />
            </linearGradient>
          </defs>
          <path d="M24 4c2 12 6 18 20 20-14 2-18 8-20 20-2-12-6-18-20-20 14-2 18-8 20-20Z" fill={`url(#cg-s${id})`} />
          <path d="M38 32c.8 4.4 2.2 6.8 7 7.6-4.8.8-6.2 3.2-7 7.6-.8-4.4-2.2-6.8-7-7.6 4.8-.8 6.2-3.2 7-7.6Z" fill="#e0b877" opacity="0.9" />
        </svg>
      )
    case 'cake':
      return (
        <svg {...common}>
          <defs>
            <linearGradient id={`cg-c${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff6f2" />
              <stop offset="100%" stopColor="#f4c9d4" />
            </linearGradient>
            <linearGradient id={`cg-c2${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f7b3c4" />
              <stop offset="100%" stopColor="#d97b95" />
            </linearGradient>
          </defs>
          <rect x="9" y="26" width="30" height="15" rx="3" fill={`url(#cg-c2${id})`} />
          <path d="M9 29q3.75-4 7.5 0T24 29t7.5 0T39 29v4H9Z" fill={`url(#cg-c${id})`} />
          <rect x="14" y="16" width="20" height="11" rx="3" fill={`url(#cg-c${id})`} />
          <path d="M14 19q2.5-3.4 5 0t5 0 5 0 5 0v3H14Z" fill="#fffdfb" />
          <rect x="22.5" y="8" width="3" height="8" rx="1.4" fill="#f3a4b8" />
          <path d="M24 2.5c2 1.6 2.6 3.4 2.6 4.6a2.6 2.6 0 1 1-5.2 0c0-1.2.6-3 2.6-4.6Z" fill="#f6a13c" />
          <circle cx="15" cy="35" r="1.3" fill="#e8a7bb" />
          <circle cx="27" cy="36" r="1.3" fill="#f6d6a8" />
          <circle cx="33" cy="34" r="1.3" fill="#cbb9ea" />
          <path d="M6 42h36" stroke="#d9c3bd" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      )
    case 'tulip':
      return (
        <svg {...common}>
          <defs>
            <linearGradient id={`cg-t${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffc9d8" />
              <stop offset="100%" stopColor="#d75a78" />
            </linearGradient>
          </defs>
          <path d="M24 42V26" stroke="#7fa184" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M24 34c-6 0-9-3.4-10-7.6 5-1.2 9 2.4 10 7.6Zm0-4c6 0 9-3.4 10-7.6-5-1.2-9 2.4-10 7.6Z" fill="#9dbba0" />
          <path d="M24 8c4 0 6.6 2.6 6 6.4-.6 4.4-3.4 8.6-6 11-2.6-2.4-5.4-6.6-6-11C17.4 10.6 20 8 24 8Z" fill={`url(#cg-t${id})`} />
          <path d="M24 9.4c0 5 .4 9 0 14" stroke="#c94f70" strokeWidth="1.3" opacity="0.5" fill="none" />
        </svg>
      )
    default:
      return null
  }
}

import { Link } from 'react-router-dom'
import { centre } from '../../data/content'
import logo from '../../assets/logo.png'
import logoReversed from '../../assets/logo-reversed.png'

/**
 * The Lumina Sparks mark: a gold figure reaching for a star above an open
 * book. This is the centre's real logo, supplied as a PNG.
 *
 * Two variants, because the book is navy: the full-colour mark would vanish
 * into the navy header, footer and CTA band. `onNavy` swaps in the reversed
 * lockup, where the book is cream and the gold is unchanged — standard brand
 * practice for a dark surface.
 *
 * The source's baked-in cream background was removed and the artwork trimmed;
 * see the note in README under "The logo" for how to regenerate it.
 */
export const Mark = ({ className = 'h-10 w-auto', onNavy = false }) => (
  <img
    src={onNavy ? logoReversed : logo}
    // Decorative here: every use sits beside the centre's name in text, so a
    // filled alt would make a screen reader announce the name twice.
    alt=""
    width={224}
    height={158}
    className={className}
    loading="eager"
    decoding="async"
  />
)

const Logo = ({ onNavy = false, className = '' }) => (
  <Link
    to="/"
    className={`flex items-center gap-3 ${className}`}
    aria-label={`${centre.name} — home`}
  >
    <Mark onNavy={onNavy} className="h-14 w-auto shrink-0" />
    <span className="leading-none">
      <span
        className={`block font-display text-xl font-semibold tracking-tight ${
          onNavy ? 'text-cream' : 'text-navy'
        }`}
      >
        Lumina <span className={onNavy ? 'text-gold-400' : 'text-gold-ink'}>Sparks</span>
      </span>
      <span
        className={`mt-1 block text-xs font-semibold uppercase tracking-[0.2em] ${
          onNavy ? 'text-navy-200' : 'text-ink-mute'
        }`}
      >
        Learning Centre
      </span>
    </span>
  </Link>
)

export default Logo

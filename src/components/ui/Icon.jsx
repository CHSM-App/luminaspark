/**
 * SVG icon set — no emoji, no icon font. All 24×24 on a consistent stroke.
 * Decorative by default; pass a `title` when the icon carries meaning that
 * is not already in adjacent text.
 */
const paths = {
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
  whatsapp:
    'M12 3a9 9 0 0 0-7.7 13.7L3 21l4.5-1.2A9 9 0 1 0 12 3zM9.2 8.4c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .6.4l.7 1.7c.1.2 0 .4-.1.5l-.5.6c.6 1.1 1.5 2 2.6 2.6l.6-.6c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5 0 .8-.6 1.6-1.4 1.8-1.2.2-3.3-.7-4.9-2.3-1.5-1.5-2.2-3.5-2-4.5 0-.3.1-.6.3-.9z',
  mail: 'M4 6h16v12H4zM4 7l8 6 8-6',
  pin: 'M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
  laptop: 'M5 6h14v9H5zM3 18h18M10 18h4',
  home: 'M4 11l8-6 8 6M6 10v9h12v-9',
  users: 'M16 19v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 17.5V19M10 10.5a3.25 3.25 0 1 0 0-6.5 3.25 3.25 0 0 0 0 6.5zM20 19v-1.5a3.5 3.5 0 0 0-2.5-3.35M15 4.2a3.25 3.25 0 0 1 0 6.1',
  note: 'M6 3h9l4 4v14H6zM15 3v4h4M9 12h6M9 16h4',
  award: 'M12 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM8.5 14L7 22l5-2.5L17 22l-1.5-8',
  spark: 'M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7z',
  play: 'M7 4.5v15l13-7.5z',

  // Programme icons. `icon` in content.js must name one of these — an
  // unknown name silently falls back to `spark`, which is how all six
  // programme cards ended up sharing one symbol before these existed.
  book: 'M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5V5.5M8 7.5h8M8 11h5',
  sound: 'M4 10v4h3.5L12 17.5v-11L7.5 10zM15.5 9.5a3.5 3.5 0 0 1 0 5M18 7a7 7 0 0 1 0 10',
  pen: 'M4 20l4.5-1L19 8.5 15.5 5 5 15.5zM14.5 6l3.5 3.5',
  puzzle:
    'M6 6h4.5V4.75a1.5 1.5 0 0 1 3 0V6H18v4.5h1.25a1.5 1.5 0 0 1 0 3H18V18h-4.5v-1.25a1.5 1.5 0 0 0-3 0V18H6v-4.5H4.75a1.5 1.5 0 0 1 0-3H6z',
  compass: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15.5 8.5l-2.2 4.8-4.8 2.2 2.2-4.8z',
  sprout:
    'M12 21v-7.5M12 13.5c0-3.6 2.7-5.5 6.5-5.5 0 3.6-2.7 5.5-6.5 5.5zM12 13.5C12 10.7 9.7 9 6.5 9c0 2.8 2.3 4.5 5.5 4.5z',
}

const Icon = ({ name, title, className = 'h-5 w-5', strokeWidth = 1.75, filled = false }) => {
  // Fail loudly in development. The fallback is fine in production, but a
  // silent one hid six identical programme icons for a whole build.
  if (import.meta.env.DEV && name && !paths[name]) {
    console.warn(`Icon: no path named "${name}" — falling back to "spark".`)
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : 'true'}
      aria-label={title}
    >
      {title ? <title>{title}</title> : null}
      <path d={paths[name] || paths.spark} />
    </svg>
  )
}

export default Icon

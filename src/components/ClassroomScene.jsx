import { useEffect, useState } from 'react'

/**
 * The hero image: a phonics lesson in progress.
 *
 * This is the site's signature element and does the "this is a school for
 * young children" work before a single word is read — a chalkboard, a
 * teacher, and three children at desks.
 *
 * The board runs the actual lesson: the sounds c, a and t appear one at a
 * time, then blend into "cat". That is exactly what the centre teaches, so
 * the illustration is the teaching content rather than a decoration of it.
 */

// The blend sequence, as a real phonics teacher would pace it.
const STEPS = ['c', 'a', 't', 'blend']
const STEP_MS = 900
const HOLD_MS = 2600

const ClassroomScene = () => {
  const [step, setStep] = useState(0)

  // A timer is an external system, so an Effect is the right tool. It is
  // skipped entirely under reduced motion, where the finished word shows
  // immediately instead of animating.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStep(STEPS.length - 1)
      return undefined
    }
    const atEnd = step === STEPS.length - 1
    const id = setTimeout(
      () => setStep((current) => (current + 1) % STEPS.length),
      atEnd ? HOLD_MS : STEP_MS,
    )
    return () => clearTimeout(id)
  }, [step])

  const blended = step === STEPS.length - 1
  const shown = (index) => step >= index || blended

  return (
    <figure className="m-0">
      <svg
        viewBox="0 0 640 520"
        className="w-full"
        role="img"
        aria-label="A class in progress: a teacher at a chalkboard blending the sounds c, a and t into the word cat, with three children at their desks."
      >
        {/* ---------------------------------------------- room */}
        <rect x="0" y="0" width="640" height="520" rx="24" fill="var(--cream-deep)" />

        {/* window, so the room reads as a room */}
        <g>
          <rect x="486" y="66" width="112" height="96" rx="8" fill="#cfe3ef" />
          <path d="M486 128h112M542 66v96" stroke="var(--cream-deep)" strokeWidth="6" />
          <rect
            x="486"
            y="66"
            width="112"
            height="96"
            rx="8"
            fill="none"
            stroke="var(--wood)"
            strokeWidth="6"
          />
        </g>

        {/* ---------------------------------------------- chalkboard */}
        <g>
          <rect x="40" y="48" width="404" height="252" rx="12" fill="var(--wood)" />
          <rect x="52" y="60" width="380" height="228" rx="6" fill="var(--board)" />

          {/* The lesson: c · a · t  →  cat. Centred on the board's inner
              area (x=52..432, centre x=242) now that the sum which used to
              occupy the right-hand side has been removed. */}
          <g fontFamily="var(--font-display)" textAnchor="middle">
            {['c', 'a', 't'].map((sound, index) => (
              <text
                key={sound}
                x={176 + index * 66}
                y={158}
                fontSize="58"
                fill="var(--chalk)"
                style={{
                  opacity: shown(index) ? 1 : 0.12,
                  transition: 'opacity 320ms var(--ease)',
                }}
              >
                {sound}
              </text>
            ))}

            {/* dots between the sounds: they are separate until they blend */}
            <g fill="var(--chalk)" style={{ opacity: blended ? 0 : 0.75, transition: 'opacity 320ms var(--ease)' }}>
              <circle cx="209" cy="140" r="3.5" />
              <circle cx="275" cy="140" r="3.5" />
            </g>

            <g style={{ opacity: blended ? 1 : 0, transition: 'opacity 420ms var(--ease)' }}>
              {/* a downward arrow to the blended word, on its own line */}
              <path
                d="M242 176v20"
                stroke="var(--gold)"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M232 188l10 11 10-11"
                stroke="var(--gold)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <text x="242" y="256" fontSize="66" fill="var(--gold)">
                cat
              </text>
              {/* the chalk underline a teacher draws under a finished word */}
              <path
                d="M204 270q38 9 76 0"
                stroke="var(--gold)"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          </g>

          {/* chalk ledge */}
          <rect x="52" y="288" width="380" height="12" rx="4" fill="var(--wood)" />
          <rect x="76" y="290" width="34" height="7" rx="3.5" fill="var(--chalk)" />
          <rect x="120" y="290" width="20" height="7" rx="3.5" fill="var(--gold-400)" />
        </g>

        {/* ---------------------------------------------- teacher */}
        <g>
          <path d="M492 322c0-30 20-48 44-48s44 18 44 48v58h-88z" fill="var(--navy)" />
          <circle cx="536" cy="250" r="27" fill="#e8b891" />
          <path
            d="M509 246c0-20 12-32 27-32s27 12 27 32c0-12-8-19-16-20-8-5-22-5-30 0-5 2-8 9-8 20z"
            fill="#2b1a12"
          />
          {/* arm raised toward the board, stopping clear of its frame */}
          <path
            d="M498 318c-14-12-24-34-26-56"
            stroke="#e8b891"
            strokeWidth="15"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="470" cy="252" r="9" fill="#e8b891" />
        </g>

        {/* ---------------------------------------------- children at desks */}
        {[
          { x: 92, shirt: 'var(--gold)', skin: '#e8b891', hair: '#3a2417' },
          { x: 258, shirt: 'var(--board)', skin: '#c98d5f', hair: '#241611' },
          { x: 396, shirt: '#b8496a', skin: '#f0c9a4', hair: '#4a2c18' },
        ].map((child) => (
          <g key={child.x} transform={`translate(${child.x} 336)`}>
            {/* child */}
            <circle cx="42" cy="30" r="21" fill={child.skin} />
            <path
              d="M21 28c0-16 9-25 21-25s21 9 21 25c0-9-7-14-13-15-6-4-17-4-23 0-4 2-6 6-6 15z"
              fill={child.hair}
            />
            <path d="M14 96c0-24 12-38 28-38s28 14 28 38z" fill={child.shirt} />
            {/* desk */}
            <rect x="0" y="96" width="84" height="10" rx="5" fill="var(--wood)" />
            <rect x="10" y="106" width="7" height="34" rx="3.5" fill="var(--wood)" />
            <rect x="67" y="106" width="7" height="34" rx="3.5" fill="var(--wood)" />
            {/* open book on the desk */}
            <path d="M22 96c8-6 16-6 20-2 4-4 12-4 20 2z" fill="var(--chalk)" />
            <path d="M42 94v2" stroke="var(--ink-mute)" strokeWidth="1.5" />
          </g>
        ))}

        {/* floor line */}
        <path d="M0 476h640" stroke="var(--line)" strokeWidth="4" />
      </svg>

      {/* A live caption, so the animation is not information a screen reader
          or a reduced-motion user misses. */}
      <figcaption className="mt-6 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-mute">
          On the board today
        </span>
        <span className="mt-2 block text-base text-ink-soft">
          {blended
            ? 'Three sounds blended into a whole word — the first word most children read on their own.'
            : 'Sounding out c, a, t…'}
        </span>
      </figcaption>
    </figure>
  )
}

export default ClassroomScene

import { useEffect, useState } from 'react'

/**
 * Tracks which in-page section is currently in view on the long Home page.
 *
 * Used by the header so it can swap its site links for section links once the
 * reader is inside the page. Returns `{ active, past }`:
 *
 *   active — id of the section in view, or '' before any
 *   past   — true once the hero has scrolled away
 *
 * Both use IntersectionObserver rather than a scroll handler, so nothing runs
 * on every frame.
 */
export const useSectionTracking = (ids, { enabled = true } = {}) => {
  const [active, setActive] = useState('')
  const [past, setPast] = useState(false)

  // Has the hero scrolled away? The hero is the first <section> in <main>.
  useEffect(() => {
    if (!enabled) {
      setPast(false)
      return undefined
    }
    const hero = document.querySelector('main > section')
    if (!hero) return undefined

    const io = new IntersectionObserver(([entry]) => setPast(!entry.isIntersecting), {
      rootMargin: '-100px 0px 0px 0px',
    })
    io.observe(hero)
    return () => io.disconnect()
  }, [enabled])

  // Which section is in view? The topmost intersecting one wins, so the
  // highlight follows the heading reaching the top of the viewport rather
  // than whichever section happens to cross the middle.
  useEffect(() => {
    if (!enabled) {
      setActive('')
      return undefined
    }
    const targets = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!targets.length) return undefined

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (!visible.length) return
        const topmost = visible.reduce((a, b) =>
          a.boundingClientRect.top < b.boundingClientRect.top ? a : b,
        )
        setActive(topmost.target.id)
      },
      { rootMargin: '-20% 0px -70% 0px', threshold: 0 },
    )
    targets.forEach((t) => io.observe(t))
    return () => io.disconnect()
  }, [ids, enabled])

  return { active, past }
}

/**
 * The in-page sections of the Home page, in document order.
 *
 * The hero is included deliberately. Without it the nav had no way back to
 * the top of the page, and nothing was highlighted while the reader was
 * actually in the hero — the bar defaulted to showing "Programmes" as
 * current, which was simply wrong.
 */
export const HOME_SECTIONS = [
  { id: 'top', label: 'Home' },
  { id: 'programmes', label: 'Programmes' },
  { id: 'levels', label: 'Levels' },
  { id: 'approach', label: 'Approach' },
  { id: 'educator', label: 'Educator' },
  { id: 'enrolment', label: 'Admissions' },
  { id: 'faqs', label: 'FAQs' },
]

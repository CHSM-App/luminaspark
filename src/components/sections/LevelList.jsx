import { levels, TODO } from '../../data/content'
import Reveal from '../ui/Reveal'

/** Renders a confirmed value, or marks it clearly as outstanding. */
const Detail = ({ label, value }) => {
  const pending = value === TODO
  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-mute">{label}</dt>
      <dd className={`mt-1 text-base ${pending ? 'italic text-ink-mute' : 'font-semibold text-navy'}`}>
        {pending ? 'To be confirmed — ask at the first session' : value}
      </dd>
    </div>
  )
}

/**
 * The seven Jolly Phonics levels. Numbered because the programme genuinely
 * is a fixed sequence — Level 4 depends on Level 3 — which is also why a
 * child is placed by the diagnostic rather than starting at Level 1.
 *
 * `headingLevel` keeps the document outline correct: these are <h3> when the
 * list sits inside a section on the long Home page, and <h3> under the
 * Programmes page's own <h2>.
 */
const LevelList = ({ className = '' }) => (
  <ol className={`space-y-6 ${className}`}>
    {levels.map((level, index) => (
      <Reveal as="li" key={level.number} delay={index * 50}>
        <article className="card grid gap-6 p-6 sm:p-8 lg:grid-cols-[auto_1fr_auto] lg:items-start lg:gap-10">
          <p
            aria-hidden="true"
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gold-100 font-display text-2xl font-semibold text-gold-ink"
          >
            {level.number}
          </p>

          <div>
            <h3 className="text-2xl">
              <span className="sr-only">Level {level.number}: </span>
              {level.title}
            </h3>
            <p className="mt-3 text-base text-ink-soft">
              <span className="font-semibold text-navy">Focus: </span>
              {level.focus}
            </p>
            <p className="mt-2 text-base text-ink-soft">
              <span className="font-semibold text-navy">By the end: </span>
              {level.outcome}
            </p>
          </div>

          <dl className="grid shrink-0 gap-4 border-t border-line pt-4 sm:grid-cols-2 lg:w-56 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <Detail label="Duration" value={level.duration} />
            <Detail label="Age range" value={level.ageRange} />
          </dl>
        </article>
      </Reveal>
    ))}
  </ol>
)

export default LevelList

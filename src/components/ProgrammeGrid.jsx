import { programmes } from '../data/content'
import Icon from './ui/Icon'
import Reveal from './ui/Reveal'

/**
 * The six programmes. `headingLevel` keeps the document outline correct:
 * the cards are <h3> under a section <h2> on the long Home page, but <h2>
 * directly under the <h1> on the Programmes page, where there is no section
 * heading between. Skipping a level breaks heading navigation.
 *
 * Deliberately unnumbered — a parent picks the one that
 * fits their child, so this is a set to choose from, not a sequence to work
 * through. (The phonics levels and the enrolment steps are sequences, and
 * those are the only two places numbering appears.)
 */
const ProgrammeGrid = ({ headingLevel: Heading = 'h3' }) => (
  <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
    {programmes.map((programme, index) => (
      <Reveal as="li" key={programme.id} delay={index * 60} className="h-full">
        <article className="card flex h-full flex-col p-6">
          <div className="flex items-start justify-between gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold-100 text-gold-ink">
              <Icon name={programme.icon} className="h-6 w-6" />
            </span>
            <span className="rounded-full bg-navy-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-navy">
              {programme.level}
            </span>
          </div>

          <Heading className="mt-6 text-xl">{programme.name}</Heading>
          <p className="mt-3 text-base text-ink-soft">{programme.summary}</p>

          <ul className="mt-5 space-y-2 border-t border-line pt-5">
            {programme.points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-base text-ink-soft">
                <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-gold" strokeWidth={2.5} />
                {point}
              </li>
            ))}
          </ul>
        </article>
      </Reveal>
    ))}
  </ul>
)

export default ProgrammeGrid

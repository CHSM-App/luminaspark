import { courseSchema, useSeo } from '../lib/seo'
import ProgrammeGrid from '../components/ProgrammeGrid'
import LevelList from '../components/sections/LevelList'
import Button from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'

const PROGRAMMES_SCHEMA = [courseSchema()]

const Programmes = () => {
  useSeo({
    title: 'Programmes — tuition, phonics, grammar and more',
    description:
      'Six programmes for Grades 1 to 7: school tuition, Jolly Phonics Levels 1 to 7, English grammar, activity-based learning, one-to-one study support and school readiness.',
    path: '/programmes',
    schema: PROGRAMMES_SCHEMA,
  })

  return (
    <>
      <section className="border-b border-line pb-16 pt-8 lg:pb-24 lg:pt-10">
        <div className="shell">
          <SectionHeading
            as="h1"
            eyebrow="Programmes"
            title="What we teach"
            lead="Six programmes, each with its own progression. A child can join one or several — the free first session tells us which actually fit."
          />
          <ProgrammeGrid headingLevel="h2" />
        </div>
      </section>

      {/* The phonics levels get their own section: it is the one programme
          that is genuinely a fixed sequence, and the detail parents ask
          about most. */}
      <section className="border-b border-line bg-cream-deep py-16 lg:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="Jolly Phonics in detail"
            title="Seven levels, taught in order"
            lead="Each level depends on the one before it. Your child joins at the level the diagnostic session shows they are ready for — not at Level 1 by default."
          />

          <LevelList className="mt-12" />

          <Reveal className="mt-8 rounded-lg border border-dashed border-gold bg-gold-50 p-6">
            <h3 className="text-xl">Durations, age ranges and fees</h3>
            <p className="mt-2 max-w-measure text-base text-ink-soft">
              These are confirmed on the call rather than published, because they depend on the
              programme, the mode and which batch has room. We would rather quote you the figure
              that actually applies to your child.
            </p>
          </Reveal>

          <Reveal className="mt-12">
            <Button to="/admissions" variant="outline">
              How enrolment works
              <Icon name="arrow" className="h-5 w-5" />
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  )
}

export default Programmes

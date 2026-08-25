import { about, approach, centre, enrolmentSteps, heroStats, promises } from '../data/content'
import { courseSchema, useSeo } from '../lib/seo'
import ClassroomScene from '../components/ClassroomScene'
import EnquiryForm from '../components/EnquiryForm'
import ProgrammeGrid from '../components/ProgrammeGrid'
import EducatorPanel from '../components/sections/EducatorPanel'
import FaqList from '../components/sections/FaqList'
import LevelList from '../components/sections/LevelList'
import NumberedSteps from '../components/sections/NumberedSteps'
import Button from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'

const HOME_SCHEMA = [courseSchema()]

const Home = () => {
  useSeo({
    title: 'Tuition, Jolly Phonics and English grammar for Grades 1 to 7',
    description:
      'A coaching centre in Bengaluru for children in Grades 1 to 7: school tuition, the full Jolly Phonics sequence and English grammar. Batches capped at eight children. First session free.',
    path: '/',
    schema: HOME_SCHEMA,
  })

  return (
    <>
      {/* ---------------------------------------------------------- hero */}
      <section id="top" className="ruled relative scroll-mt-24 overflow-hidden border-b border-line">
        <div className="shell grid items-center gap-10 pb-10 pt-6 sm:pb-14 sm:pt-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:pb-24 lg:pt-10">
          <div className="order-2 animate-fade-up lg:order-1">
            <p className="eyebrow">{centre.modes} · Grades 1 to 7</p>

            {/* The marker-pen highlight is bound to the word itself, so it
                stays put however the headline wraps.

                Geometry is in `em`, so it tracks the font size. The offset is
                measured, not guessed: at 72px the glyph box runs to y=538,
                but "noticed" has no descenders, so its letters stop near
                y=520 and the last ~18px (0.25em) is empty descender space.
                bottom:0.24em lifts the bar out of that gap and into the lower
                third of the letters, the way a marker pen actually falls. */}
            <h1 className="mt-6 text-balance text-5xl">
              Small batches, where every child gets{' '}
              <span className="relative inline-block align-baseline">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-[-0.1em] bottom-[0.24em] h-[0.26em] bg-gold-100"
                />
                <span className="relative">noticed</span>
              </span>
              .
            </h1>

            <p className="prose-measure mt-6">
              {centre.name} teaches school tuition, the full Jolly Phonics sequence and English
              grammar to children in Grades 1 to 7 — in batches of no more than {centre.batchCap},
              so one educator knows exactly where every child is stuck.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="#enquire" size="lg">
                Book a free session
                <Icon name="arrow" className="h-5 w-5" />
              </Button>
              <Button href="#programmes" variant="outline" size="lg">
                See the programmes
              </Button>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-6">
              {heroStats.map((stat) => (
                <div key={stat.label}>
                  <dd className="font-display text-3xl font-semibold text-navy">{stat.value}</dd>
                  <dt className="mt-1 text-sm text-ink-mute">{stat.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          {/* A class in progress. This carries the "school for young children"
              signal that a logo on a card cannot. */}
          <Reveal className="relative order-1 lg:order-2">
            <ClassroomScene />
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------ programmes */}
      <section id="programmes" className="scroll-mt-24 border-b border-line py-16 lg:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="Programmes"
            title="Six programmes, one child at a time"
            lead="Each is taught as its own course with its own progression, so a child can join phonics without tuition, or tuition without grammar."
          />
          <ProgrammeGrid />
        </div>
      </section>

      {/* -------------------------------------------------- phonics levels */}
      <section id="levels" className="scroll-mt-24 border-b border-line bg-cream-deep py-16 lg:py-24">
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
        </div>
      </section>

      {/* -------------------------------------------------------- approach */}
      <section id="approach" className="scroll-mt-24 border-b border-line py-16 lg:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="Our approach"
            title="What actually closes the gap"
            lead={about.approachIntro}
          />
          <NumberedSteps steps={approach} className="mt-12" />
        </div>
      </section>

      {/* -------------------------------------------------------- promises */}
      {/* Set on the chalkboard green, so the classroom cue appears a second
          time further down the page rather than only in the hero. */}
      <section className="chalk-dust relative border-b border-line bg-board py-16 lg:py-24">
        <div className="shell">
          <SectionHeading
            onNavy
            eyebrow="Why parents choose us"
            title="What you get, every month you are with us"
          />

          <ul className="mt-12 grid gap-x-12 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {promises.map((promise, index) => (
              <Reveal as="li" key={promise.title} delay={index * 50}>
                <h3 className="flex items-start gap-3 text-xl text-chalk">
                  <Icon
                    name="check"
                    className="mt-1 h-5 w-5 shrink-0 text-gold-400"
                    strokeWidth={2.5}
                  />
                  {promise.title}
                </h3>
                <p className="mt-2 pl-8 text-base text-chalk-dim">{promise.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* -------------------------------------------------------- educator */}
      <section id="educator" className="scroll-mt-24 border-b border-line py-16 lg:py-24">
        <EducatorPanel />
      </section>

      {/* ------------------------------------------------------- enrolment */}
      <section
        id="enrolment"
        className="scroll-mt-24 border-b border-line bg-cream-deep py-16 lg:py-24"
      >
        <div className="shell">
          <SectionHeading
            eyebrow="Admissions"
            title="Five steps, in this order"
            lead="The first session is free and there is no obligation to enrol afterwards."
          />
          <NumberedSteps steps={enrolmentSteps} className="mt-12" />
        </div>
      </section>

      {/* ------------------------------------------------------------ FAQs */}
      <section id="faqs" className="scroll-mt-24 border-b border-line py-16 lg:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="Questions"
            title="What parents ask before they call"
            lead="If yours is not here, phone the centre — it is usually quicker than email."
          />
          <FaqList className="mt-12" />
        </div>
      </section>

      {/* --------------------------------------------------------- enquiry */}
      <section id="enquire" className="scroll-mt-24 py-16 lg:py-24">
        <div className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Enquire"
              title="Tell us about your child"
              lead="The form opens WhatsApp with your details filled in — press send there and we reply within one working day to arrange the free diagnostic session."
            />
            <Reveal className="mt-8 space-y-4">
              <a
                href={centre.phoneHref}
                className="flex min-h-tap items-center gap-3 text-lg font-semibold text-navy transition-colors duration-fast ease-brand hover:text-gold-ink"
              >
                <Icon name="phone" className="h-5 w-5 shrink-0" />
                {centre.phoneDisplay}
              </a>
              <p className="text-base text-ink-mute">
                Calls and WhatsApp both reach the centre directly.
              </p>
            </Reveal>
          </div>

          <EnquiryForm />
        </div>
      </section>
    </>
  )
}

export default Home

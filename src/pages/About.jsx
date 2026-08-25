import { about, approach, centre } from '../data/content'
import { useSeo } from '../lib/seo'
import Icon from '../components/ui/Icon'
import { Mark } from '../components/ui/Logo'
import EducatorPanel from '../components/sections/EducatorPanel'
import NumberedSteps from '../components/sections/NumberedSteps'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'

const About = () => {
  useSeo({
    title: 'About the centre',
    description:
      'How Lumina Sparks teaches: a diagnostic first, batches capped at eight, guided practice and a written progress note every month. Founded and taught by Ujwala More.',
    path: '/about',
  })

  return (
    <>
      <section className="border-b border-line pb-16 pt-8 lg:pb-24 lg:pt-10">
        <div className="shell grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading as="h1" eyebrow="About us" title="A centre built around one problem" />
            <div className="mt-6 space-y-4">
              {about.story.map((paragraph) => (
                <p key={paragraph} className="prose-measure">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <Reveal className="flex justify-center">
            <div className="flex max-w-sm flex-col items-center rounded-lg border border-line bg-white px-8 py-12 text-center shadow-card">
              <Mark className="h-24 w-auto" />
              <p className="mt-6 font-display text-2xl italic text-gold-ink">{centre.tagline}</p>
              <p className="mt-4 text-base text-ink-soft">
                {centre.modes} · {centre.city}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* The approach is a real sequence — diagnostic, then batch, then
          guided practice, then the monthly note — so it is numbered. */}
      <section className="border-b border-line bg-cream-deep py-16 lg:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="Our approach"
            title="What actually closes the gap"
            lead={about.approachIntro}
          />

          <NumberedSteps steps={approach} className="mt-12" />
        </div>
      </section>

      {/* ------------------------------------------------------- educator */}
      <section className="border-b border-line py-16 lg:py-24">
        <EducatorPanel />
      </section>

      <section className="py-16 lg:py-24">
        <div className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="The method"
            title="Why Jolly Phonics"
            className="lg:sticky lg:top-28 lg:self-start"
          />

          <Reveal className="space-y-4">
            {about.whyJollyPhonics.map((paragraph) => (
              <p key={paragraph} className="text-lg text-ink-soft">
                {paragraph}
              </p>
            ))}

            <p className="flex items-start gap-3 rounded-lg border border-line bg-white p-6 text-base text-ink-soft shadow-card">
              <Icon name="spark" className="mt-1 h-5 w-5 shrink-0 text-gold" filled />
              <span>
                Jolly Phonics is a published programme with its own materials and sequence. This
                centre teaches it; it is not affiliated with or endorsed by its publisher.
              </span>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}

export default About

import { centre, enrolmentSteps, faqs, TODO } from '../data/content'
import { useSeo } from '../lib/seo'
import { whatsappEnquiryLink } from '../lib/submitEnquiry'
import FaqList from '../components/sections/FaqList'
import NumberedSteps from '../components/sections/NumberedSteps'
import Button from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'

const FAQ_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
}

const ADMISSIONS_SCHEMA = [FAQ_SCHEMA]

const Admissions = () => {
  useSeo({
    title: 'Admissions and the free first session',
    description:
      'How to enrol at Lumina Sparks: book a free session, we place your child at the right Jolly Phonics level, then you confirm the seat. Online and offline batches.',
    path: '/admissions',
    schema: ADMISSIONS_SCHEMA,
  })

  return (
    <>
      <section className="border-b border-line pb-16 pt-8 lg:pb-24 lg:pt-10">
        <div className="shell">
          <SectionHeading
            as="h1"
            eyebrow="Admissions"
            title="Start with a free session"
            lead="A short diagnostic, no charge, no obligation. It is how we find where the understanding stopped — and how you decide whether we are right for your child."
          />

          <Reveal className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button to="/contact" size="lg">
              Book a free session
              <Icon name="arrow" className="h-5 w-5" />
            </Button>
            <Button
              href={whatsappEnquiryLink()}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="lg"
            >
              <Icon name="whatsapp" className="h-5 w-5" />
              Ask on WhatsApp
            </Button>
          </Reveal>
        </div>
      </section>

      {/* A genuine sequence, so the steps are numbered. */}
      <section className="border-b border-line bg-cream-deep py-16 lg:py-24">
        <div className="shell">
          <SectionHeading eyebrow="Enrolment" title="Five steps, in this order" />

          <NumberedSteps steps={enrolmentSteps} className="mt-12" />
        </div>
      </section>

      <section className="border-b border-line py-16 lg:py-24">
        <div className="shell grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-2xl">Batch timings</h2>
            <p className="mt-3 text-base text-ink-soft">
              Batches run online and at the centre, on weekdays after school hours and at weekends.
            </p>
            <p className="mt-4 rounded border border-dashed border-gold bg-gold-50 p-4 text-base italic text-ink-soft">
              {TODO}: exact days and times. They change through the term as batches fill, so we
              confirm them on the call rather than publishing a timetable that goes out of date.
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h2 className="text-2xl">What to bring</h2>
            <ul className="mt-4 space-y-3">
              {[
                'Your child, at a time when they are not tired or hungry.',
                'A recent school notebook or report, if you have one to hand.',
                'The questions you actually want answered — including about fees.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-ink-soft">
                  <Icon name="check" className="mt-1 h-5 w-5 shrink-0 text-gold" strokeWidth={2.5} />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-base text-ink-soft">
              Online sessions need only a laptop or tablet with a working camera.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading eyebrow="Questions" title="Before you call" />
            <Reveal className="mt-6">
              <a
                href={centre.phoneHref}
                className="flex min-h-tap items-center gap-3 text-lg font-semibold text-navy hover:text-gold-ink"
              >
                <Icon name="phone" className="h-5 w-5 shrink-0" />
                {centre.phoneDisplay}
              </a>
            </Reveal>
          </div>

          <FaqList className="mt-12" />
        </div>
      </section>
    </>
  )
}

export default Admissions

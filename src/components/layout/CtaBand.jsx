import { centre } from '../../data/content'
import { whatsappEnquiryLink } from '../../lib/submitEnquiry'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'

/**
 * The closing ask, repeated on every page. One primary action (book the
 * demo) and two ways to reach a person, because a parent deciding on a
 * phone will often rather message than fill in a form.
 */
const CtaBand = () => (
  <section className="on-navy bg-navy py-16">
    <Reveal className="shell flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <h2 className="text-3xl text-cream">Start with a free session</h2>
        <p className="mt-3 max-w-measure text-lg text-navy-300">
          One short session, no charge, no obligation. You see how we teach; we find out where your
          child is starting from.
        </p>
      </div>

      <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
        <Button to="/contact" size="lg">
          Book a free session
          <Icon name="arrow" className="h-5 w-5" />
        </Button>
        <Button
          href={whatsappEnquiryLink()}
          target="_blank"
          rel="noopener noreferrer"
          variant="onNavy"
          size="lg"
        >
          <Icon name="whatsapp" className="h-5 w-5" />
          WhatsApp us
        </Button>
      </div>
    </Reveal>

    <p className="shell mt-8 flex flex-wrap items-center gap-x-2 text-sm text-navy-300">
      Prefer to talk?
      <a
        href={centre.phoneHref}
        className="inline-flex min-h-tap items-center font-semibold text-gold-400 underline underline-offset-4"
      >
        Call {centre.phoneDisplay}
      </a>
    </p>
  </section>
)

export default CtaBand

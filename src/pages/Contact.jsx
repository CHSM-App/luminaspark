import { centre, TODO } from '../data/content'
import { useSeo } from '../lib/seo'
import { whatsappEnquiryLink } from '../lib/submitEnquiry'
import EnquiryForm from '../components/EnquiryForm'
import Icon from '../components/ui/Icon'
import Reveal from '../components/ui/Reveal'
import SectionHeading from '../components/ui/SectionHeading'

const ContactRow = ({ icon, label, children }) => (
  <li className="flex gap-4">
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-100 text-gold-ink">
      <Icon name={icon} className="h-5 w-5" />
    </span>
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-mute">{label}</p>
      <div className="mt-1 text-lg text-navy">{children}</div>
    </div>
  </li>
)

const Contact = () => {
  useSeo({
    title: 'Contact and book a demo',
    description:
      'Book a free first session at Lumina Sparks. Call or WhatsApp +91 94222 29951, or send the enquiry form. Tuition, phonics and grammar for Grades 1 to 7 in Bengaluru.',
    path: '/contact',
  })

  return (
    <section className="pb-16 pt-8 lg:pb-24 lg:pt-10">
      <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionHeading
            as="h1"
            eyebrow="Contact"
            title="Book a free session"
            lead="The form opens WhatsApp with your details filled in, so you send it in one tap. Prefer to talk? Call the centre instead."
          />

          <Reveal as="ul" className="mt-10 space-y-6">
            <ContactRow icon="phone" label="Phone">
              <a
                href={centre.phoneHref}
                className="inline-flex min-h-tap items-center font-semibold hover:text-gold-ink"
              >
                {centre.phoneDisplay}
              </a>
            </ContactRow>

            <ContactRow icon="whatsapp" label="WhatsApp">
              <a
                href={whatsappEnquiryLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-tap items-center font-semibold hover:text-gold-ink"
              >
                Message the centre
              </a>
            </ContactRow>

            {centre.email && (
              <ContactRow icon="mail" label="Email">
                <a href={`mailto:${centre.email}`} className="font-semibold hover:text-gold-ink">
                  {centre.email}
                </a>
              </ContactRow>
            )}

            <ContactRow icon="pin" label="Centre">
              {centre.city}
              <span className="mt-1 block text-sm italic text-ink-mute">{TODO}: street address</span>
            </ContactRow>

            <ContactRow icon="clock" label="Class timings">
              {centre.modes}
              <span className="mt-1 block text-sm italic text-ink-mute">
                {TODO}: exact days and times
              </span>
            </ContactRow>
          </Reveal>

          {/* Map placeholder: no embed until the street address is confirmed.
              An iframe pointing at the wrong pin is worse than none. */}
          <Reveal
            className="mt-10 flex aspect-[4/3] flex-col items-center justify-center rounded-lg border border-dashed border-line bg-cream-deep p-6 text-center"
            aria-label="Map placeholder"
          >
            <Icon name="pin" className="h-8 w-8 text-ink-mute" />
            <p className="mt-4 text-base font-semibold text-navy">Map goes here</p>
            <p className="mt-1 max-w-measure text-sm text-ink-mute">
              {TODO}: embed the centre location once the street address is confirmed.
            </p>
          </Reveal>
        </div>

        <div>
          <h2 className="sr-only">Enquiry form</h2>
          <EnquiryForm />
        </div>
      </div>
    </section>
  )
}

export default Contact

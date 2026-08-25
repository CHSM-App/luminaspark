import { educator } from '../../data/content'
import Icon from '../ui/Icon'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

/**
 * The founder: name, role, bio and credentials.
 *
 * A named, credentialled teacher is one of the strongest trust signals a
 * small centre has, so this gets a full section rather than a line in the
 * footer.
 */
const EducatorPanel = () => (
  <div className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
    <Reveal>
      <SectionHeading eyebrow="The educator" title={educator.name} />
      <p className="mt-2 text-base font-semibold uppercase tracking-[0.1em] text-gold-ink">
        {educator.role}
      </p>
    </Reveal>

    <Reveal delay={80}>
      <div className="space-y-4">
        {educator.bio.map((paragraph) => (
          <p key={paragraph} className="text-lg text-ink-soft">
            {paragraph}
          </p>
        ))}
      </div>

      <ul className="mt-8 space-y-3 border-t border-line pt-6">
        {educator.credentials.map((credential) => (
          <li key={credential} className="flex items-start gap-3 text-base text-ink-soft">
            <Icon name="award" className="mt-1 h-5 w-5 shrink-0 text-gold" />
            {credential}
          </li>
        ))}
      </ul>
    </Reveal>
  </div>
)

export default EducatorPanel

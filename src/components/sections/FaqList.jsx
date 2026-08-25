import { faqs } from '../../data/content'
import Reveal from '../ui/Reveal'

/**
 * Every question, always open.
 *
 * Deliberately not an accordion: a parent deciding on a coaching centre is
 * scanning for the one answer that matters to them (fees, timings, batch
 * size), and hiding nine of ten answers behind clicks makes that scan
 * slower, not tidier. It also keeps the answers findable with Ctrl-F and
 * readable by search engines.
 */
const FaqList = ({ className = '' }) => (
  <Reveal as="dl" className={`divide-y divide-line border-y border-line ${className}`}>
    {faqs.map((faq) => (
      <div key={faq.q} className="py-6">
        <dt className="font-display text-xl font-semibold text-navy">{faq.q}</dt>
        <dd className="mt-2 max-w-3xl text-base text-ink-soft">{faq.a}</dd>
      </div>
    ))}
  </Reveal>
)

export default FaqList

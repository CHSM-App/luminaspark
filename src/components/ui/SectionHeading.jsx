import Reveal from './Reveal'

/**
 * `as` sets the heading level so the document outline stays correct — a
 * section heading is not always an <h2>. Never skip a level for styling.
 *
 * `onNavy` means "this sits on a dark surface" — navy or the chalkboard
 * green. Both take the same light treatment.
 */
const SectionHeading = ({
  eyebrow,
  title,
  lead,
  as: Tag = 'h2',
  onNavy = false,
  align = 'left',
  className = '',
}) => (
  <Reveal className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-2xl ${className}`}>
    {eyebrow && (
      <p className={`eyebrow ${onNavy ? 'text-gold-400' : ''} ${align === 'center' ? 'justify-center' : ''}`}>
        {eyebrow}
      </p>
    )}
    <Tag className={`mt-4 text-3xl ${onNavy ? 'text-chalk' : ''}`}>{title}</Tag>
    {lead && <p className={`mt-4 text-lg ${onNavy ? 'text-chalk-dim' : 'text-ink-soft'}`}>{lead}</p>}
  </Reveal>
)

export default SectionHeading

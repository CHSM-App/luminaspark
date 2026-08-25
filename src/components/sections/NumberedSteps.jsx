import Reveal from '../ui/Reveal'

/**
 * A vertical numbered timeline, used for the two genuine sequences on this
 * site: the four-step approach and the five enrolment steps. Numbering is
 * meaningful in both (step 3 depends on step 2) — it appears nowhere else.
 *
 * `steps` items need `title` and `body`; `number` is optional and falls back
 * to the position, so both content shapes work.
 */
const NumberedSteps = ({ steps, className = '' }) => (
  <ol className={`max-w-3xl ${className}`}>
    {steps.map((step, index) => (
      <Reveal
        as="li"
        key={step.title}
        delay={index * 60}
        className="relative flex gap-6 pb-10 last:pb-0"
      >
        {index < steps.length - 1 && (
          <span aria-hidden="true" className="absolute bottom-0 left-6 top-14 w-px bg-line" />
        )}
        <span
          aria-hidden="true"
          className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gold bg-cream font-display text-lg font-semibold text-gold-ink"
        >
          {step.number || index + 1}
        </span>
        <div className="pt-2">
          <h3 className="text-xl">{step.title}</h3>
          {/* max-w-measure caps the line at ~80 characters. Without it these
              ran to 97cpl, past the comfortable 75-95 range for body text. */}
          <p className="mt-2 max-w-measure text-base text-ink-soft">{step.body}</p>
        </div>
      </Reveal>
    ))}
  </ol>
)

export default NumberedSteps

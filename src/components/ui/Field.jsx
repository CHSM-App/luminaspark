/**
 * Form field with a visible label, inline error and optional helper text.
 *
 * Placeholders never stand in for labels — a placeholder disappears the
 * moment someone starts typing, which is exactly when they need the label.
 * Errors sit next to the field they belong to, not in a summary at the top.
 */
const controlClasses = (invalid) =>
  `w-full min-h-tap rounded border bg-white px-4 py-3 text-input text-ink transition-colors duration-fast ease-brand placeholder:text-ink-mute ${
    invalid ? 'border-danger' : 'border-line hover:border-navy-300'
  }`

const Field = ({
  id,
  label,
  type = 'text',
  error,
  hint,
  required = false,
  as = 'input',
  options = [],
  className = '',
  ...rest
}) => {
  const describedBy = [error ? `${id}-error` : null, hint ? `${id}-hint` : null]
    .filter(Boolean)
    .join(' ')

  const shared = {
    id,
    name: id,
    required,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy || undefined,
    className: controlClasses(error),
    ...rest,
  }

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex items-baseline gap-2 text-sm font-semibold text-navy">
        {label}
        {required && (
          <span className="text-danger" aria-hidden="true">
            *
          </span>
        )}
        {!required && <span className="text-xs font-normal text-ink-mute">Optional</span>}
      </label>

      {as === 'textarea' ? (
        <textarea rows={4} {...shared} />
      ) : as === 'select' ? (
        <select {...shared}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input type={type} {...shared} />
      )}

      {hint && (
        <p id={`${id}-hint`} className="mt-2 text-xs text-ink-mute">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm font-semibold text-danger">
          {error}
        </p>
      )}
    </div>
  )
}

export default Field

import { Link } from 'react-router-dom'

/**
 * Gold is a FILL only — text on a gold fill is always navy-900 (10.4:1).
 * Never render gold text on cream; use `text-gold-ink` for that.
 */
const variants = {
  primary: 'bg-gold text-navy-900 hover:bg-gold-400',
  navy: 'bg-navy text-cream hover:bg-navy-700',
  outline: 'border border-navy text-navy hover:bg-navy hover:text-cream',
  onNavy: 'bg-cream text-navy hover:bg-white',
}

const sizes = {
  // Every size clears the 44×44px minimum touch target.
  md: 'min-h-tap px-6 text-base',
  lg: 'min-h-[3.25rem] px-8 text-lg',
}

const base =
  'inline-flex items-center justify-center gap-3 rounded-full font-semibold transition-colors duration-fast ease-brand disabled:cursor-not-allowed disabled:opacity-60'

/**
 * Renders a <Link>, an <a> or a <button> depending on the props given, so
 * navigation is always a real link and actions are always a real button.
 */
const Button = ({
  to,
  href,
  type = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}) => {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  )
}

export default Button

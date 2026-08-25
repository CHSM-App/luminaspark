import { Link } from 'react-router-dom'
import { centre, nav, TODO } from '../../data/content'
import Icon from '../ui/Icon'
import Logo from '../ui/Logo'
import { whatsappEnquiryLink } from '../../lib/submitEnquiry'

const Footer = () => (
  <footer className="on-navy border-t border-navy-700 bg-navy-900 py-16 text-navy-300">
    <div className="shell grid gap-12 md:grid-cols-3">
      <div>
        <Logo onNavy />
        <p className="mt-6 font-display text-xl italic text-gold-400">{centre.tagline}</p>
        <p className="mt-4 max-w-measure text-base">
          Tuition, Jolly Phonics and English grammar for children in Grades 1 to 7 — online and at
          our centre in {centre.city}.
        </p>
      </div>

      <nav aria-label="Footer">
        <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-cream">Pages</h2>
        <ul className="mt-4 space-y-1">
          {nav.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className="flex min-h-tap items-center text-base text-navy-300 transition-colors duration-fast ease-brand hover:text-cream"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div>
        <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-cream">Contact</h2>
        <ul className="mt-4 space-y-1">
          <li>
            <a
              href={centre.phoneHref}
              className="flex min-h-tap items-center gap-3 text-base text-navy-300 transition-colors duration-fast ease-brand hover:text-cream"
            >
              <Icon name="phone" className="h-4 w-4 shrink-0" />
              {centre.phoneDisplay}
            </a>
          </li>
          <li>
            <a
              href={whatsappEnquiryLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-tap items-center gap-3 text-base text-navy-300 transition-colors duration-fast ease-brand hover:text-cream"
            >
              <Icon name="whatsapp" className="h-4 w-4 shrink-0" />
              Message on WhatsApp
            </a>
          </li>
          {centre.email && (
            <li>
              <a
                href={`mailto:${centre.email}`}
                className="flex min-h-tap items-center gap-3 text-base text-navy-300 hover:text-cream"
              >
                <Icon name="mail" className="h-4 w-4 shrink-0" />
                {centre.email}
              </a>
            </li>
          )}
          <li className="flex items-start gap-3 py-3 text-base">
            <Icon name="pin" className="mt-1 h-4 w-4 shrink-0" />
            <span>
              {centre.city}
              <span className="mt-1 block text-xs text-navy-200">{TODO}: street address</span>
            </span>
          </li>
        </ul>
      </div>
    </div>

    <div className="shell mt-12 flex flex-col gap-2 border-t border-navy-700 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
      <p>
        © {new Date().getFullYear()} {centre.name}
      </p>
      <p>{centre.modes} · Levels 1 to 7</p>
    </div>
  </footer>
)

export default Footer

import { whatsappEnquiryLink } from '../lib/submitEnquiry'
import Icon from './ui/Icon'

/**
 * Floating WhatsApp action, mobile only.
 *
 * Most traffic is a parent on a phone, and tapping through to WhatsApp is
 * the lowest-effort way for them to reach a person. Hidden on desktop,
 * where the header already carries a phone number and a CTA.
 *
 * Sits above the iOS home indicator via env(safe-area-inset-bottom).
 */
const WhatsAppButton = () => (
  <a
    href={whatsappEnquiryLink()}
    target="_blank"
    rel="noopener noreferrer"
    className="fixed right-4 z-30 flex min-h-tap items-center gap-2 rounded-full bg-navy px-5 py-3 text-base font-semibold text-cream shadow-lift transition-colors duration-fast ease-brand hover:bg-navy-700 lg:hidden"
    style={{ bottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))' }}
  >
    <Icon name="whatsapp" className="h-5 w-5" />
    WhatsApp
  </a>
)

export default WhatsAppButton

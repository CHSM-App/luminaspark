import { centre } from '../data/content'

/**
 * The single seam where a backend gets plugged in.
 *
 * **WhatsApp is the delivery path, not this function.** Submitting the form
 * opens wa.me with the enquiry prefilled and the parent presses send there;
 * that is what actually reaches the centre. This runs alongside as
 * fire-and-forget, so a copy can also be captured once a backend exists.
 *
 * It must never gate or delay the WhatsApp handoff: the form ignores both its
 * result and its rejection. Replace the marked block with a real POST and no
 * other file needs changing:
 *
 *   const response = await fetch('https://formspree.io/f/YOUR_ID', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify(values),
 *   })
 *   if (!response.ok) throw new Error('Enquiry failed to send')
 *
 * @param {{name: string, childAge: string, programme: string, mode: string, phone: string, message: string}} values
 * @returns {Promise<{ok: true}>}
 */
export const submitEnquiry = async (values) => {
  // ---- STUB: no network call yet. -------------------------------------
  if (import.meta.env.DEV) console.info('Enquiry (WhatsApp carries it; nothing POSTed):', values)
  // ---------------------------------------------------------------------
  return { ok: true }
}

/**
 * Builds the wa.me link the form submits to, with the enquiry prefilled.
 * Empty optional fields are omitted rather than sent as blank labels.
 *
 * Called with no arguments elsewhere (header, CTA band, footer) to produce a
 * plain "message the centre" link with no details attached.
 */
export const whatsappEnquiryLink = (values = {}) => {
  const lines = [
    'Hello, I would like to book a free session.',
    '',
    values.name?.trim() ? `Name: ${values.name.trim()}` : null,
    values.childAge?.trim() ? `Grade / age: ${values.childAge.trim()}` : null,
    values.programme ? `Programme: ${values.programme}` : null,
    values.mode ? `Preferred mode: ${values.mode}` : null,
    values.phone?.trim() ? `Phone: ${values.phone.trim()}` : null,
    values.message?.trim() ? `\n${values.message.trim()}` : null,
  ].filter(Boolean)

  return `https://wa.me/${centre.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`
}

import { useEffect } from 'react'
import { centre, programmes } from '../data/content'

const SITE_URL = 'https://luminasparks.in' // TODO — set to the real domain before launch

/** Creates or updates one <meta> tag, keyed by name or property. */
const setMeta = (key, attr, value) => {
  if (!value) return
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', value)
}

/** LocalBusiness — one per site, describing the centre itself. */
const localBusinessSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#centre`,
  name: centre.name,
  slogan: centre.tagline,
  description:
    'A coaching centre for children in Grades 1 to 7: school tuition, Jolly Phonics, English grammar and one-to-one study support. Batches capped at eight children.',
  url: SITE_URL,
  telephone: `+91${centre.phone}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    addressCountry: 'IN',
  },
})

/**
 * Course — one entry per programme the centre teaches, emitted as an
 * ItemList so Google sees all six rather than only phonics.
 */
const courseSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: programmes.map((programme, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    item: {
      '@type': 'Course',
      name: programme.name,
      description: programme.summary,
      educationalLevel: programme.level,
      provider: { '@type': 'Organization', name: centre.name, sameAs: SITE_URL },
      hasCourseInstance: {
        '@type': 'CourseInstance',
        courseMode: ['Online', 'Onsite'],
        location: { '@type': 'Place', name: centre.name, address: 'Bengaluru, Karnataka, IN' },
      },
    },
  })),
})

/**
 * Sets the document title, meta description, OG/Twitter tags and JSON-LD for
 * the current page.
 *
 * This is a legitimate Effect: it synchronises React state with an external
 * system (document.head), which React does not otherwise own.
 */
export const useSeo = ({ title, description, path = '/', schema = [] }) => {
  useEffect(() => {
    const fullTitle = `${title} | ${centre.name}`
    const url = `${SITE_URL}${path}`

    document.title = fullTitle
    setMeta('description', 'name', description)
    setMeta('og:title', 'property', fullTitle)
    setMeta('og:description', 'property', description)
    setMeta('og:url', 'property', url)
    setMeta('og:type', 'property', 'website')
    setMeta('og:site_name', 'property', centre.name)
    setMeta('og:locale', 'property', 'en_IN')
    setMeta('twitter:card', 'name', 'summary_large_image')
    setMeta('twitter:title', 'name', fullTitle)
    setMeta('twitter:description', 'name', description)

    let canonical = document.head.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = url

    // Structured data: LocalBusiness sitewide, plus whatever the page adds.
    const blocks = [localBusinessSchema(), ...schema]
    const nodes = blocks.map((block) => {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.dataset.seo = 'page'
      script.textContent = JSON.stringify(block)
      document.head.appendChild(script)
      return script
    })

    return () => nodes.forEach((node) => node.remove())
  }, [title, description, path, schema])
}

export { courseSchema }

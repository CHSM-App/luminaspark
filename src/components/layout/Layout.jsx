import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import CtaBand from './CtaBand'
import Footer from './Footer'
import Header from './Header'
import WhatsAppButton from '../WhatsAppButton'

/**
 * Restores the reader to the top of the page on navigation, which a
 * client-side router does not do on its own. Deep links and the browser
 * back button keep working — only the scroll position is touched.
 */
const ScrollToTop = () => {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])
  return null
}

const Layout = () => (
  <>
    <ScrollToTop />
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-navy focus:px-6 focus:py-3 focus:font-semibold focus:text-cream"
    >
      Skip to content
    </a>

    <Header />

    <main id="main">
      <Outlet />
      <CtaBand />
    </main>

    <Footer />
    <WhatsAppButton />
  </>
)

export default Layout

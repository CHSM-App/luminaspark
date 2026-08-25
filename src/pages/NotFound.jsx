import { useSeo } from '../lib/seo'
import Button from '../components/ui/Button'

/**
 * An empty screen is an invitation to act — so this offers the two things
 * someone who mistyped a URL most likely wanted.
 */
const NotFound = () => {
  useSeo({
    title: 'Page not found',
    description: 'That page does not exist. Find the phonics programme, admissions or contact details instead.',
    path: '/404',
  })

  return (
    <section className="py-24">
      <div className="shell max-w-2xl">
        <p className="eyebrow">404</p>
        <h1 className="mt-4 text-4xl">That page does not exist</h1>
        <p className="prose-measure mt-4">
          The link may be out of date. The programme details and the free session booking are both a
          tap away.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button to="/">Go to the home page</Button>
          <Button to="/programmes" variant="outline">
            See the programme
          </Button>
        </div>
      </div>
    </section>
  )
}

export default NotFound

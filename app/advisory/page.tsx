import Link from '@/components/Link'
import JsonLd from '@/components/JsonLd'
import NapBlock from '@/components/NapBlock'
import PageHero from '@/components/PageHero'
import AnswerCallout from '@/components/AnswerCallout'
import GuideGrid from '@/components/GuideGrid'
import { genPageMetadata } from 'app/seo'
import siteMetadata from '@/data/siteMetadata'
import { pageMedia } from '@/data/pageMedia'
import { breadcrumbSchema, serviceSchema, webPageSchema } from '@/lib/schema'

const title = 'Multifamily and Mixed-Use Acquisition Advisory'
const description =
  'Eugene Boyle, Ph.D. underwrites multifamily and mixed-use acquisitions, structures equity waterfalls and runs due diligence for family offices and land developers in California and Nevada.'
const path = '/advisory'

export const metadata = genPageMetadata({
  title,
  description,
  image: pageMedia.advisory.src,
  alternates: { canonical: `${siteMetadata.siteUrl}${path}` },
})

const services = [
  {
    name: 'Acquisition underwriting',
    detail:
      'A model of income, cost, debt and exit for one specific property. It shows which assumptions carry the return and how far each can move before the deal stops working.',
  },
  {
    name: 'Equity waterfall structuring',
    detail:
      'The order in which investors are paid: return of capital, preferred return, then the profit split. The terms are tested against a weak outcome as well as the base case.',
  },
  {
    name: 'Due diligence',
    detail:
      'A review of title, leases, financials, zoning status and sponsor terms. Findings are tied back to the model, so each one has a number beside it.',
  },
  {
    name: 'Entitlement risk review',
    detail:
      'What the site is approved for today, what still needs a vote, and what each month of delay costs. KLB founder Kelly Lynn Boyle leads entitlement strategy.',
  },
]

const h2 =
  'font-display text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl dark:text-gray-100'
const body = 'text-lg leading-relaxed text-gray-700 dark:text-gray-300'

export default function AdvisoryPage() {
  const schemas = [
    webPageSchema({ title, description, path, image: pageMedia.advisory }),
    serviceSchema({ name: title, description, path, offerings: services }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Advisory', path },
    ]),
  ]

  return (
    <>
      <JsonLd data={schemas} />
      <div className="space-y-16 pt-6">
        <div>
          <PageHero
            eyebrow="KLB Consultants · California and Nevada"
            title={title}
            summary="The gap between a financial model and a public approval is where many deals lose money. This work sits on the capital side of that gap."
            imageSrc={pageMedia.advisory.src}
            imageAlt={pageMedia.advisory.alt}
            priority
            ctas={[
              { href: '/contact', label: 'Discuss an acquisition', primary: true },
              { href: '/faq/acquisition', label: 'Common questions' },
            ]}
          />
          <AnswerCallout label="In brief">
            Eugene Boyle, Ph.D. is Managing Director at KLB Consultants. He underwrites multifamily
            and mixed-use acquisitions, structures equity waterfalls, and runs due diligence for
            family offices and land developers in California and Nevada. KLB founder Kelly Lynn
            Boyle leads the entitlement strategy that the underwriting depends on.
          </AnswerCallout>
        </div>

        <section>
          <h2 className={h2}>What the advisory work covers</h2>
          <dl className="mt-8 divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-700 dark:border-gray-700">
            {services.map((service) => (
              <div key={service.name} className="grid gap-2 py-6 md:grid-cols-3 md:gap-8">
                <dt>
                  <h3 className="font-display text-xl font-semibold text-gray-900 dark:text-gray-100">
                    {service.name}
                  </h3>
                </dt>
                <dd className={`${body} md:col-span-2`}>{service.detail}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2 className={h2}>Guides to the terms that decide a deal</h2>
          <p className={`${body} mt-4 max-w-3xl`}>
            Each guide uses invented numbers to show the arithmetic. None describes a real
            transaction.
          </p>
          <GuideGrid />
        </section>

        <section className="max-w-3xl">
          <h2 className={h2}>How a CFO and patent agent reads a deal</h2>
          <p className={`${body} mt-4`}>
            Boyle was CFO of a public company through its move from the OTC Bulletin Board to the
            American Stock Exchange, so he has prepared the kind of disclosures he now reviews. His
            J.D. and patent agent registration inform how he reads documents, and his MBA and
            engineering degree inform how he builds models.
          </p>
          <p className="mt-5">
            <Link href="/experience" className="text-primary-500 font-semibold hover:underline">
              See the full career history
            </Link>
          </p>
        </section>

        <section className="max-w-3xl">
          <h2 className={h2}>Private placements at Boyle Family Office</h2>
          <p className={`${body} mt-4`}>
            As Investment Director since 2009, Boyle directs investments for the family’s own
            office, with a focus on late-stage private companies held through special purpose
            vehicles. He writes the{' '}
            <a
              href="https://www.linkedin.com/newsletters/pre-ipo-market-intelligence-7270869533144297472/"
              className="text-primary-500 font-medium hover:underline"
              rel="noopener noreferrer"
            >
              Pre-IPO Market Intelligence newsletter
            </a>{' '}
            on LinkedIn.
          </p>
        </section>

        <section className="max-w-3xl">
          <h2 className={h2}>Licensing and limits</h2>
          <p className={`${body} mt-4`}>
            Boyle is a California Real Estate Salesperson, license 02282581. His responsible broker
            is Kelly Lynn Boyle, license 02012693. A California license does not authorize brokerage
            in other states. This page is general information. It is not an offer to buy or sell
            property or securities, and it is not investment, legal or tax advice.
          </p>
        </section>

        <NapBlock />
      </div>
    </>
  )
}

import Link from '@/components/Link'
import JsonLd from '@/components/JsonLd'
import NapBlock from '@/components/NapBlock'
import PageHero from '@/components/PageHero'
import { acquisitionFaqs } from '@/data/faqs/acquisition'
import { pageMedia } from '@/data/pageMedia'
import siteMetadata from '@/data/siteMetadata'
import { genPageMetadata } from 'app/seo'
import { breadcrumbSchema, faqPageSchema, webPageSchema } from '@/lib/schema'

const title = 'Acquisition Advisory: Questions and Answers'
const description =
  'Plain answers on Eugene Boyle’s acquisition work at KLB Consultants: equity waterfalls, entitlement risk, pre-IPO SPVs, licensing and how to make contact.'
const path = '/faq/acquisition'

export const metadata = genPageMetadata({
  title,
  description,
  image: pageMedia.advisory.src,
  alternates: { canonical: `${siteMetadata.siteUrl}${path}` },
})

export default function AcquisitionFaqPage() {
  const schemas = [
    webPageSchema({ title, description, path, image: pageMedia.advisory }),
    faqPageSchema(acquisitionFaqs, `${siteMetadata.siteUrl}${path}`),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Questions and answers', path: '/faq' },
      { name: 'Advisory', path: '/advisory' },
      { name: 'Questions and answers', path },
    ]),
  ]

  return (
    <>
      <JsonLd data={schemas} />
      <div className="space-y-10 pt-6">
        <PageHero
          eyebrow="FAQ"
          title={title}
          summary="What the work covers, the terms that come up most, and the licenses behind it."
          imageSrc={pageMedia.advisory.src}
          imageAlt={pageMedia.advisory.alt}
          priority
        />
        <div className="max-w-3xl divide-y divide-gray-200 dark:divide-gray-700">
          {acquisitionFaqs.map((faq) => (
            <section key={faq.question} className="py-7">
              <h2 className="font-display text-2xl font-semibold text-gray-900 dark:text-gray-100">
                {faq.question}
              </h2>
              <p className="mt-3 text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                {faq.answer}
              </p>
            </section>
          ))}
        </div>
        <p className="text-gray-700 dark:text-gray-300">
          More detail:{' '}
          <Link href="/advisory" className="text-primary-500 font-medium hover:underline">
            Advisory work
          </Link>
          {' · '}
          <Link href="/experience" className="text-primary-500 font-medium hover:underline">
            Career experience
          </Link>
        </p>
        <NapBlock />
      </div>
    </>
  )
}

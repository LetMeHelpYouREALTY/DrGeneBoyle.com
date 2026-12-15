import Link from '@/components/Link'
import JsonLd from '@/components/JsonLd'
import NapBlock from '@/components/NapBlock'
import PageHero from '@/components/PageHero'
import { acquisitionFaqs } from '@/data/faqs/acquisition'
import { ctmtAttentionFaqs } from '@/data/faqs/ctmt-attention'
import { motherhoodSmiFaqs } from '@/data/faqs/motherhood-smi'
import { pageMedia } from '@/data/pageMedia'
import siteMetadata from '@/data/siteMetadata'
import { genPageMetadata } from 'app/seo'
import { breadcrumbSchema, webPageSchema } from '@/lib/schema'

const title = 'Questions and Answers'
const description =
  'Answers from Eugene Boyle, Ph.D. on real estate acquisitions, the CTMT-2 attention test, and motherhood and serious mental illness.'
const path = '/faq'

export const metadata = genPageMetadata({
  title,
  description,
  image: pageMedia.topics.src,
  alternates: { canonical: `${siteMetadata.siteUrl}${path}` },
})

const groups = [
  { href: '/faq/acquisition', title: 'Acquisitions and capital', faqs: acquisitionFaqs },
  { href: '/faq/ctmt-attention', title: 'CTMT-2 and attention', faqs: ctmtAttentionFaqs },
  {
    href: '/faq/motherhood-smi',
    title: 'Motherhood and serious mental illness',
    faqs: motherhoodSmiFaqs,
  },
]

export default function FaqPage() {
  const schemas = [
    webPageSchema({ title, description, path, image: pageMedia.topics }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: title, path },
    ]),
  ]

  return (
    <>
      <JsonLd data={schemas} />
      <div className="space-y-10 pt-6">
        <PageHero
          eyebrow="FAQ"
          title={title}
          summary={description}
          imageSrc={pageMedia.topics.src}
          imageAlt={pageMedia.topics.alt}
          priority
        />
        {groups.map((group) => (
          <section key={group.href}>
            <h2 className="font-display text-2xl font-semibold text-gray-900 dark:text-gray-100">
              {group.title}
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-gray-700 dark:text-gray-300">
              {group.faqs.map((faq) => (
                <li key={faq.question}>{faq.question}</li>
              ))}
            </ul>
            <p className="mt-4">
              <Link href={group.href} className="text-primary-500 font-semibold hover:underline">
                Read the answers: {group.title}
              </Link>
            </p>
          </section>
        ))}
        <NapBlock />
      </div>
    </>
  )
}

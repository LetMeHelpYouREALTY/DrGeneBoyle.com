import Link from '@/components/Link'
import JsonLd from '@/components/JsonLd'
import NapBlock from '@/components/NapBlock'
import PageHero from '@/components/PageHero'
import AnswerCallout from '@/components/AnswerCallout'
import { ctmtAttentionFaqs } from '@/data/faqs/ctmt-attention'
import { pageMedia } from '@/data/pageMedia'
import siteMetadata from '@/data/siteMetadata'
import { genPageMetadata } from 'app/seo'
import { breadcrumbSchema, faqPageSchema, webPageSchema } from '@/lib/schema'

const title = 'CTMT-2 Questions and Answers'
const description =
  'What the CTMT-2 test is, whether it can diagnose ADHD, and what Eugene Boyle’s 2024 dissertation found in 30 students.'
const path = '/faq/ctmt-attention'

export const metadata = genPageMetadata({
  title,
  description,
  image: pageMedia.faqCtmt.src,
  alternates: { canonical: `${siteMetadata.siteUrl}${path}` },
})

export default function CtmtAttentionFaqPage() {
  const pageUrl = `${siteMetadata.siteUrl}${path}`
  const schemas = [
    webPageSchema({ title, description, path, image: pageMedia.faqCtmt }),
    faqPageSchema(ctmtAttentionFaqs, pageUrl),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Questions and answers', path: '/faq' },
      { name: 'CTMT-2', path },
    ]),
  ]

  return (
    <>
      <JsonLd data={schemas} />
      <div className="space-y-8 pt-6">
        <PageHero
          eyebrow="FAQ"
          title={title}
          summary="Short answers about the test and the 2024 dissertation that studied it."
          imageSrc={pageMedia.faqCtmt.src}
          imageAlt={pageMedia.faqCtmt.alt}
          priority
        />

        <AnswerCallout>
          The CTMT-2 is a timed trail-making test that can support an attention assessment. It does
          not diagnose ADHD by itself. Full study:{' '}
          <Link href="/blog/ctmt-attention-trail-making-dissertation">CTMT-2 dissertation</Link>.
          Topic hub: <Link href="/topics/ctmt-attention">CTMT-2 & attentional assessment</Link>.
        </AnswerCallout>

        <div className="space-y-8">
          {ctmtAttentionFaqs.map((faq) => (
            <section
              key={faq.question}
              className="rounded-xl border border-gray-200 bg-white/70 p-6 dark:border-gray-700 dark:bg-gray-900/50"
            >
              <h2 className="font-display text-xl font-semibold text-gray-900 dark:text-gray-100">
                {faq.question}
              </h2>
              <p className="mt-3 max-w-3xl text-gray-700 dark:text-gray-300">{faq.answer}</p>
            </section>
          ))}
        </div>

        <NapBlock />
      </div>
    </>
  )
}

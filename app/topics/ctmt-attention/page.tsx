import Link from '@/components/Link'
import JsonLd from '@/components/JsonLd'
import NapBlock from '@/components/NapBlock'
import PageHero from '@/components/PageHero'
import AnswerCallout from '@/components/AnswerCallout'
import { genPageMetadata } from 'app/seo'
import siteMetadata from '@/data/siteMetadata'
import { pageMedia } from '@/data/pageMedia'
import { breadcrumbSchema, webPageSchema } from '@/lib/schema'

const title = 'CTMT-2 & Attentional Assessment'
const description =
  'Guides to the CTMT-2 trail-making test, WISC-V processing speed and TEA-Ch2 attention scores, with results from Eugene Boyle’s 2024 dissertation.'
const path = '/topics/ctmt-attention'

export const metadata = genPageMetadata({
  title,
  description,
  image: pageMedia.ctmtAttention.src,
  alternates: { canonical: `${siteMetadata.siteUrl}${path}` },
})

const keyTakeaways = [
  'Boyle (2024) studied CTMT-2 with WISC-V, CAt-C, and TEA-Ch2 in ages 8–15 (N = 30).',
  'CTMT-2 performance related to processing speed (PSI) and TEA-Ch2 selective/everyday attention.',
  'CTMT-2 trails did not predict sustained attention or inattention ratings.',
  'The CTMT-2 can support a wider assessment. It does not diagnose ADHD by itself.',
]

const clusterLinks = [
  {
    href: '/blog/ctmt-attention-trail-making-dissertation',
    label: 'Research brief: CTMT-2 dissertation (Boyle, 2024)',
  },
  { href: '/blog/what-is-ctmt-2', label: 'What is the CTMT-2? Ages, trails and index scores' },
  {
    href: '/blog/ctmt-2-processing-speed-wisc-v',
    label: 'WISC-V Processing Speed Index and the CTMT-2',
  },
  {
    href: '/blog/ctmt-2-selective-everyday-attention',
    label: 'TEA-Ch2 subtests, index scores and the CTMT-2',
  },
  {
    href: '/blog/adhd-assessment-attention-children',
    label: 'How attention is assessed in children with possible ADHD',
  },
  { href: '/faq/ctmt-attention', label: 'FAQ: CTMT-2 & attention' },
  { href: '/glossary/ctmt-attention', label: 'Glossary: CTMT-2 terms' },
  { href: '/publications', label: 'Publications index' },
]

export default function CtmtAttentionTopicPage() {
  const schemas = [
    webPageSchema({ title, description, path, image: pageMedia.ctmtAttention }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Topics', path: '/topics' },
      { name: 'CTMT-2 & attentional assessment', path },
    ]),
  ]

  return (
    <>
      <JsonLd data={schemas} />
      <div className="space-y-8 pt-6">
        <PageHero
          eyebrow="Topic hub"
          title={title}
          summary="What the CTMT-2 measures and what a 2024 dissertation found when 30 students took it."
          imageSrc={pageMedia.ctmtAttention.src}
          imageAlt={pageMedia.ctmtAttention.alt}
          priority
          ctas={[
            {
              href: '/blog/ctmt-attention-trail-making-dissertation',
              label: 'Read research brief',
              primary: true,
            },
            { href: '/faq/ctmt-attention', label: 'Open FAQ' },
          ]}
        />

        <AnswerCallout>
          The CTMT-2 is a timed test in which a person connects numbers and letters in order. Eugene
          Boyle’s 2024 dissertation found that it tracked processing speed, selective attention and
          everyday attention in 30 students, but not sustained attention.
        </AnswerCallout>

        <section>
          <h2 className="font-display text-2xl font-semibold text-gray-900 dark:text-gray-100">
            Key takeaways
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-gray-700 dark:text-gray-300">
            {keyTakeaways.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl font-semibold text-gray-900 dark:text-gray-100">
            Guides and answers
          </h2>
          <ul className="mt-4 space-y-3">
            {clusterLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-primary-500 font-medium hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <NapBlock />
      </div>
    </>
  )
}

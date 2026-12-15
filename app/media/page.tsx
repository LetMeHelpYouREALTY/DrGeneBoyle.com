import Link from '@/components/Link'
import Image from '@/components/Image'
import JsonLd from '@/components/JsonLd'
import NapBlock from '@/components/NapBlock'
import { genPageMetadata } from 'app/seo'
import siteMetadata from '@/data/siteMetadata'
import siteIdentity from '@/data/siteIdentity'
import { siteMedia } from '@/data/siteMedia'
import { breadcrumbSchema, webPageSchema } from '@/lib/schema'

const title = 'Media Kit and Speaker Bio'
const description =
  'Ready-to-use bios, a headshot, interview topics and citations for Eugene Boyle, Ph.D. of KLB Consultants, for editors, podcast hosts and event planners.'
const path = '/media'
const headshot = {
  src: siteMedia.eugeneBoyleHeadshot.local,
  alt: 'Headshot of Eugene Boyle, Ph.D.',
}

export const metadata = genPageMetadata({
  title,
  description,
  image: headshot.src,
  alternates: { canonical: `${siteMetadata.siteUrl}${path}` },
})

const topics = [
  {
    href: '/blog/real-estate-equity-waterfall-example',
    title: 'How an equity waterfall behaves when a deal underperforms',
  },
  {
    href: '/blog/entitlement-risk-acquisition-underwriting',
    title: 'How public approvals change an acquisition model',
  },
  {
    href: '/blog/pre-ipo-spv-due-diligence',
    title: 'What an investor in a pre-IPO SPV actually owns',
  },
  {
    href: '/blog/adhd-assessment-attention-children',
    title: 'Why attention tests and rating scales can disagree',
  },
  {
    href: '/topics/motherhood-and-smi',
    title: 'What a 2019 study found about motherhood and serious mental illness',
  },
]

const h2 = 'font-display text-3xl font-semibold tracking-tight text-gray-900 dark:text-gray-100'
const body = 'mt-4 max-w-3xl text-lg leading-relaxed text-gray-700 dark:text-gray-300'
const link = 'text-primary-500 font-semibold hover:underline'

export default function MediaPage() {
  const schemas = [
    webPageSchema({ title, description, path, image: headshot, type: 'ProfilePage' }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Media kit', path },
    ]),
  ]

  return (
    <>
      <JsonLd data={schemas} />
      <div className="space-y-14 pt-10">
        <header className="flex flex-col gap-8 sm:flex-row sm:items-center">
          <Image
            src={headshot.src}
            alt={headshot.alt}
            width={224}
            height={224}
            priority
            className="h-56 w-56 rounded-2xl object-cover"
          />
          <div>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl dark:text-gray-100">
              {title}
            </h1>
            <p className={body}>
              Editors, podcast hosts and event planners may use the bios and headshot on this page
              when introducing Eugene Boyle, Ph.D.
            </p>
            <p className="mt-4">
              <a href={headshot.src} download className={link}>
                Download the headshot
              </a>
            </p>
          </div>
        </header>

        <section>
          <h2 className={h2}>Short bio</h2>
          <p className={body}>
            Eugene Boyle, Ph.D. is Managing Director at KLB Consultants, where he underwrites
            multifamily and mixed-use acquisitions in California and Nevada. He is a former
            public-company CFO and a registered U.S. patent agent, and he holds a J.D., an MBA and a
            Ph.D. in clinical psychology.
          </p>
        </section>

        <section>
          <h2 className={h2}>Long bio</h2>
          <p className={body}>
            Eugene Boyle, Ph.D. is Managing Director at KLB Consultants and Investment Director at
            Boyle Family Office. He models acquisitions, structures equity waterfalls and runs due
            diligence for family offices and land developers in California and Nevada.
          </p>
          <p className={body}>
            From 2000 to 2009 he was CFO, COO and director of Samaritan Pharmaceuticals. He was CFO
            when the company moved from the OTC Bulletin Board to the American Stock Exchange. He
            began his career as a U.S. Navy Surface Warfare Officer.
          </p>
          <p className={body}>
            He earned his Ph.D. in clinical psychology at Fielding Graduate University. His 2024
            dissertation studied the CTMT-2 attention test in 30 students. He is also a co-author of
            a 2019 study in the Psychiatric Rehabilitation Journal.
          </p>
        </section>

        <section>
          <h2 className={h2}>Interview and speaking topics</h2>
          <ul className="mt-5 max-w-3xl divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-700 dark:border-gray-700">
            {topics.map((topic) => (
              <li key={topic.href} className="py-4 text-lg">
                <Link href={topic.href} className={link}>
                  {topic.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className={h2}>How to credit and cite</h2>
          <p className={body}>
            Name: Eugene Boyle, Ph.D. Title: Managing Director, KLB Consultants. Website:{' '}
            {siteMetadata.siteUrl}
          </p>
          <p className={body}>
            Full citations for the dissertation and the journal article are on the{' '}
            <Link href="/publications" className={link}>
              publications page
            </Link>
            . The career history is on the{' '}
            <Link href="/experience" className={link}>
              experience page
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className={h2}>Media contact</h2>
          <p className={body}>
            Email{' '}
            <a href={`mailto:${siteIdentity.email}`} className={link}>
              {siteIdentity.email}
            </a>{' '}
            with the topic, outlet and deadline.
          </p>
        </section>

        <NapBlock />
      </div>
    </>
  )
}

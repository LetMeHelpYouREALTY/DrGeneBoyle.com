import Link from '@/components/Link'
import JsonLd from '@/components/JsonLd'
import NapBlock from '@/components/NapBlock'
import PageHero from '@/components/PageHero'
import AnswerCallout from '@/components/AnswerCallout'
import { genPageMetadata } from 'app/seo'
import siteIdentity from '@/data/siteIdentity'
import siteMetadata from '@/data/siteMetadata'
import { experience } from '@/data/experience'
import { pageMedia } from '@/data/pageMedia'
import { breadcrumbSchema, webPageSchema } from '@/lib/schema'

const title = 'Career Experience'
const description =
  'Career history of Eugene Boyle, Ph.D.: KLB Consultants, Boyle Family Office, public-company CFO at Samaritan Pharmaceuticals, forensic psychology training and the U.S. Navy.'
const path = '/experience'

export const metadata = genPageMetadata({
  title,
  description,
  image: pageMedia.about.src,
  alternates: { canonical: `${siteMetadata.siteUrl}${path}` },
})

const h2 =
  'font-display text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl dark:text-gray-100'

export default function ExperiencePage() {
  const schemas = [
    webPageSchema({ title, description, path, image: pageMedia.about, type: 'ProfilePage' }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Experience', path },
    ]),
  ]

  return (
    <>
      <JsonLd data={schemas} />
      <div className="space-y-16 pt-6">
        <div>
          <PageHero
            eyebrow="Eugene Boyle, Ph.D."
            title={title}
            summary="Finance, law, engineering and clinical research, with the most recent roles first."
            imageSrc={pageMedia.about.src}
            imageAlt={pageMedia.about.alt}
            priority
            ctas={[
              { href: siteIdentity.linkedin, label: 'View on LinkedIn', primary: true },
              { href: '/credentials', label: 'Education and credentials' },
            ]}
          />
          <AnswerCallout label="In brief">
            Eugene Boyle has been Managing Director at KLB Consultants since 2005 and Investment
            Director at Boyle Family Office since 2009. He was previously CFO, COO and director of
            Samaritan Pharmaceuticals, a public company. He later earned a Ph.D. in clinical
            psychology, and he began his career as a U.S. Navy Surface Warfare Officer.
          </AnswerCallout>
        </div>

        <section>
          <h2 className={h2}>Roles</h2>
          <ol className="mt-8 divide-y divide-gray-200 border-y border-gray-200 dark:divide-gray-700 dark:border-gray-700">
            {experience.map((job) => (
              <li key={job.organization} className="grid gap-2 py-7 md:grid-cols-4 md:gap-8">
                <p className="text-accent font-semibold">{job.period}</p>
                <div className="md:col-span-3">
                  <h3 className="font-display text-xl font-semibold text-gray-900 dark:text-gray-100">
                    {job.role}, {job.organization}
                  </h3>
                  {job.place ? (
                    <p className="text-gray-600 dark:text-gray-400">{job.place}</p>
                  ) : null}
                  <p className="mt-2 max-w-2xl text-lg leading-relaxed text-gray-700 dark:text-gray-300">
                    {job.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="max-w-3xl">
          <h2 className={h2}>Education and registrations</h2>
          <ul className="mt-6 space-y-3 text-lg text-gray-700 dark:text-gray-300">
            {siteIdentity.education.map((edu) => (
              <li key={edu.degree}>
                <strong className="text-gray-900 dark:text-gray-100">{edu.degree}</strong>,{' '}
                {edu.school}
              </li>
            ))}
            {siteIdentity.credentials.map((credential) => (
              <li key={credential}>{credential}</li>
            ))}
          </ul>
          <p className="mt-6">
            <Link href="/publications" className="text-primary-500 font-semibold hover:underline">
              Read the publications
            </Link>
          </p>
        </section>

        <NapBlock />
      </div>
    </>
  )
}

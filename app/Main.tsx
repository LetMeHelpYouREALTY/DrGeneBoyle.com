import Link from '@/components/Link'
import Image from '@/components/Image'
import Tag from '@/components/Tag'
import HomeHero from '@/components/HomeHero'
import GuideGrid from '@/components/GuideGrid'
import NapBlock from '@/components/NapBlock'
import siteMetadata from '@/data/siteMetadata'
import { experience } from '@/data/experience'
import { pageMedia } from '@/data/pageMedia'
import { formatDate } from 'pliny/utils/formatDate'

const MAX_DISPLAY = 6

const h2 =
  'font-display text-3xl font-semibold tracking-tight text-balance text-gray-900 sm:text-4xl dark:text-gray-100'

const highlights = experience.filter((job) =>
  [
    'KLB Consultants',
    'Boyle Family Office',
    'Samaritan Pharmaceuticals',
    'United States Navy',
  ].includes(job.organization)
)

const research = [
  {
    href: '/topics/ctmt-attention',
    title: 'Measuring attention in children with the CTMT-2',
    summary:
      'A 2024 dissertation study of 30 children and adolescents, ages 8 to 15, at Fielding Graduate University.',
    image: pageMedia.homeFeatureCtmt,
  },
  {
    href: '/topics/motherhood-and-smi',
    title: 'Motherhood and serious mental illness',
    summary:
      'Five themes from a 2019 study in the Psychiatric Rehabilitation Journal, co-authored with Mizock, Merg and Kompaniez-Dunigan.',
    image: pageMedia.homeFeature,
  },
]

type PostItem = {
  slug: string
  date: string
  title: string
  summary?: string
  tags?: string[]
  images?: string[]
  path: string
}

export default function Home({ posts }: { posts: PostItem[] }) {
  return (
    <>
      <HomeHero imageSrc={pageMedia.home.src} imageAlt={pageMedia.home.alt} />

      <section className="mt-24">
        <h2 className={h2}>Where a financial model meets a public approval</h2>
        <div className="mt-5 grid gap-6 text-lg leading-relaxed text-gray-700 md:grid-cols-2 md:gap-12 dark:text-gray-300">
          <p>
            Many multifamily deals are decided in the gap between the underwriting and the
            entitlements. I work on the capital side of that gap: the acquisition model, the equity
            waterfall and the due diligence, for family offices and land developers.
          </p>
          <p>
            KLB founder Kelly Lynn Boyle leads entitlement strategy on the other side. These three
            guides show the arithmetic behind the work, using invented numbers.
          </p>
        </div>
        <GuideGrid />
        <p className="mt-8">
          <Link href="/advisory" className="text-primary-600 font-semibold hover:underline">
            What the advisory work covers
          </Link>
        </p>
      </section>

      <section className="bg-mist/80 mt-24 rounded-3xl px-6 py-12 sm:px-12">
        <h2 className={h2}>A career across finance, law and psychology</h2>
        <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((job) => (
            <li key={job.organization}>
              <p className="text-accent font-semibold">{job.period}</p>
              <h3 className="font-display mt-1 text-xl font-semibold text-gray-900 dark:text-gray-100">
                {job.organization}
              </h3>
              <p className="mt-1 text-gray-700 dark:text-gray-300">{job.role}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8">
          <Link href="/experience" className="btn-secondary">
            Full career history
          </Link>
        </p>
      </section>

      <section className="mt-24">
        <h2 className={h2}>Clinical psychology research</h2>
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          {research.map((item) => (
            <Link key={item.href} href={item.href} className="group block">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-[1.02]"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <h3 className="font-display mt-5 text-2xl font-semibold text-gray-900 group-hover:underline dark:text-gray-100">
                {item.title}
              </h3>
              <p className="mt-2 text-lg text-gray-700 dark:text-gray-300">{item.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-24">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl dark:text-gray-100">
              Latest insights
            </h2>
            <p className="mt-2 max-w-2xl text-gray-600 dark:text-gray-400">
              Short briefs on acquisitions, private capital and clinical research.
            </p>
          </div>
          <Link href="/blog" className="text-primary-500 hidden text-sm font-semibold sm:inline">
            All posts →
          </Link>
        </div>

        <ul className="grid gap-6 sm:grid-cols-2">
          {!posts.length && <li>No posts found.</li>}
          {posts.slice(0, MAX_DISPLAY).map((post) => {
            const cover = post.images?.[0]
            return (
              <li key={post.slug}>
                <article className="group h-full overflow-hidden rounded-2xl border border-gray-200 bg-white/70 transition hover:-translate-y-0.5 hover:shadow-md dark:border-gray-700 dark:bg-gray-900/50">
                  {cover ? (
                    <Link href={`/blog/${post.slug}`} className="relative block aspect-[16/9]">
                      <Image
                        src={cover}
                        alt={`Cover image for ${post.title}`}
                        fill
                        className="object-cover transition duration-500 group-hover:scale-[1.02]"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </Link>
                  ) : null}
                  <div className="space-y-3 p-5">
                    <time
                      dateTime={post.date}
                      className="text-sm font-medium text-gray-500 dark:text-gray-400"
                    >
                      {formatDate(post.date, siteMetadata.locale)}
                    </time>
                    <h3 className="font-display text-xl font-semibold tracking-tight">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="text-gray-900 dark:text-gray-100"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    {post.tags?.length ? (
                      <div className="flex flex-wrap">
                        {post.tags.map((tag) => (
                          <Tag key={tag} text={tag} />
                        ))}
                      </div>
                    ) : null}
                    <p className="text-sm text-gray-600 dark:text-gray-400">{post.summary}</p>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-primary-500 inline-block text-sm font-semibold"
                      aria-label={`Read more: "${post.title}"`}
                    >
                      Read more →
                    </Link>
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
      </section>

      <div className="mt-14">
        <NapBlock />
      </div>
    </>
  )
}

import Image from '@/components/Image'
import Link from '@/components/Link'

type Cta = {
  href: string
  label: string
  primary?: boolean
}

type PageHeroProps = {
  eyebrow?: string
  title: string
  summary: string
  imageSrc: string
  imageAlt: string
  priority?: boolean
  ctas?: Cta[]
}

export default function PageHero({
  eyebrow,
  title,
  summary,
  imageSrc,
  imageAlt,
  priority = false,
  ctas = [],
}: PageHeroProps) {
  return (
    <section className="page-hero grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
      <div>
        {eyebrow ? <p className="text-accent mb-3 font-semibold">{eyebrow}</p> : null}
        <h1 className="font-display text-4xl leading-tight font-semibold text-balance text-gray-900 sm:text-5xl dark:text-white">
          {title}
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-700 dark:text-gray-300">
          {summary}
        </p>
        {ctas.length > 0 ? (
          <div className="mt-7 flex flex-wrap gap-3">
            {ctas.map((cta) => (
              <Link
                key={cta.href + cta.label}
                href={cta.href}
                className={cta.primary ? 'btn-primary' : 'btn-secondary'}
              >
                {cta.label}
              </Link>
            ))}
          </div>
        ) : null}
      </div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl sm:aspect-[16/10]">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover"
          priority={priority}
          fetchPriority={priority ? 'high' : undefined}
          sizes="(max-width: 1024px) 100vw, 560px"
        />
      </div>
    </section>
  )
}

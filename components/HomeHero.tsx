import Image from '@/components/Image'
import Link from '@/components/Link'
import { siteMedia } from '@/data/siteMedia'

type HomeHeroProps = {
  imageSrc: string
  imageAlt: string
}

export default function HomeHero({ imageSrc, imageAlt }: HomeHeroProps) {
  return (
    <section className="page-hero grid items-center gap-10 pt-8 lg:grid-cols-2 lg:gap-14 lg:pt-12">
      <div>
        <h1 className="font-display text-5xl leading-[1.05] font-semibold text-gray-900 sm:text-6xl dark:text-white">
          Eugene Boyle, Ph.D.
          <span className="text-accent mt-4 block text-2xl leading-snug text-balance sm:text-3xl">
            Multifamily acquisition underwriting, private equity and clinical research
          </span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-700 dark:text-gray-300">
          Managing Director at KLB Consultants. I underwrite multifamily and mixed-use acquisitions
          in California and Nevada, and I direct private placements for Boyle Family Office.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/advisory" className="btn-primary">
            See the advisory work
          </Link>
          <Link href="/contact" className="btn-secondary">
            Get in touch
          </Link>
        </div>
      </div>
      <div className="relative">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className="object-cover"
            priority
            fetchPriority="high"
            sizes="(max-width: 1024px) 100vw, 560px"
          />
        </div>
        <Image
          src={siteMedia.eugeneBoyleHeadshot.local}
          alt="Eugene Boyle, Ph.D."
          width={276}
          height={276}
          className="absolute -bottom-6 left-6 h-28 w-28 rounded-full border-4 border-white object-cover sm:h-36 sm:w-36 dark:border-gray-950"
        />
      </div>
    </section>
  )
}

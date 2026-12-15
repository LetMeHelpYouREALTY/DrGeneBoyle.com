import Image from '@/components/Image'
import Link from '@/components/Link'
import { advisoryGuides } from '@/data/advisoryGuides'

export default function GuideGrid() {
  return (
    <ul className="mt-8 grid gap-8 md:grid-cols-3">
      {advisoryGuides.map((guide) => (
        <li key={guide.href}>
          <Link href={guide.href} className="group block">
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
              <Image
                src={guide.image.src}
                alt={guide.image.alt}
                fill
                className="object-cover transition duration-500 group-hover:scale-[1.02]"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <h3 className="font-display mt-4 text-xl font-semibold text-gray-900 group-hover:underline dark:text-gray-100">
              {guide.title}
            </h3>
            <p className="mt-2 text-gray-600 dark:text-gray-400">{guide.summary}</p>
          </Link>
        </li>
      ))}
    </ul>
  )
}

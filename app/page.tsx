import { sortPosts, allCoreContent } from 'pliny/utils/contentlayer'
import { allBlogs } from 'contentlayer/generated'
import siteMetadata from '@/data/siteMetadata'
import { genPageMetadata } from 'app/seo'
import Main from './Main'

const title = 'Eugene Boyle, Ph.D. | Multifamily Acquisition Underwriting and Private Equity'

export const metadata = genPageMetadata({
  title: { absolute: title },
  alternates: { canonical: siteMetadata.siteUrl },
  openGraph: {
    title,
    description: siteMetadata.description,
    url: './',
    siteName: siteMetadata.title,
    images: [siteMetadata.socialBanner],
    locale: 'en_US',
    type: 'website',
  },
  twitter: { title, card: 'summary_large_image', images: [siteMetadata.socialBanner] },
})

export default async function Page() {
  const sortedPosts = sortPosts(allBlogs)
  const posts = allCoreContent(sortedPosts)
  return <Main posts={posts} />
}

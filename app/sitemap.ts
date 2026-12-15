import { MetadataRoute } from 'next'
import { allBlogs } from 'contentlayer/generated'
import siteMetadata from '@/data/siteMetadata'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = siteMetadata.siteUrl

  const blogRoutes = allBlogs
    .filter((post) => !post.draft)
    .map((post) => ({
      url: `${siteUrl}/${post.path}`,
      lastModified: post.lastmod || post.date,
    }))

  const staticRoutes = [
    '',
    'advisory',
    'experience',
    'blog',
    'topics',
    'topics/motherhood-and-smi',
    'topics/ctmt-attention',
    'faq',
    'faq/acquisition',
    'faq/motherhood-smi',
    'faq/ctmt-attention',
    'glossary',
    'glossary/ctmt-attention',
    'publications',
    'credentials',
    'contact',
    'linkedin',
    'media',
    'about',
    'tags',
  ].map((route) => ({
    url: `${siteUrl}/${route}`,
  }))

  return [...staticRoutes, ...blogRoutes]
}

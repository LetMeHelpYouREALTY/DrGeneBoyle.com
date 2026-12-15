/** @type {import("pliny/config").PlinyConfig } */
const siteMetadata = {
  title: 'Eugene Boyle, Ph.D.',
  author: 'Eugene Boyle, Ph.D.',
  headerTitle: 'Eugene Boyle',
  description:
    'Eugene Boyle, Ph.D. is Managing Director at KLB Consultants. He underwrites multifamily and mixed-use acquisitions in California and Nevada, directs private placements for Boyle Family Office, and publishes clinical psychology research.',
  language: 'en-us',
  theme: 'light',
  siteUrl: 'https://www.drgeneboyle.com',
  siteRepo: 'https://github.com/LetMeHelpYouREALTY/DrGeneBoyle.com',
  siteLogo: `${process.env.BASE_PATH || ''}/static/images/logo.png`,
  socialBanner: `${process.env.BASE_PATH || ''}/static/images/share-card.jpg`,
  // Domain address via Cloudflare Email Routing — see docs/dns.md
  email: 'info@drgeneboyle.com',
  github: 'https://github.com/geneboyle',
  linkedin: 'https://www.linkedin.com/in/geneboyle/',
  // Unused networks intentionally omitted (no placeholder URLs).
  locale: 'en-US',
  stickyNav: false,
  analytics: {
    umamiAnalytics: {
      umamiWebsiteId: process.env.NEXT_UMAMI_ID,
    },
  },
  newsletter: {
    provider: 'buttondown',
  },
  comments: {
    provider: 'giscus',
    giscusConfig: {
      repo: process.env.NEXT_PUBLIC_GISCUS_REPO,
      repositoryId: process.env.NEXT_PUBLIC_GISCUS_REPOSITORY_ID,
      category: process.env.NEXT_PUBLIC_GISCUS_CATEGORY,
      categoryId: process.env.NEXT_PUBLIC_GISCUS_CATEGORY_ID,
      mapping: 'pathname',
      reactions: '1',
      metadata: '0',
      theme: 'light',
      darkTheme: 'transparent_dark',
      themeURL: '',
      lang: 'en',
    },
  },
  search: {
    provider: 'kbar',
    kbarConfig: {
      searchDocumentsPath: `${process.env.BASE_PATH || ''}/search.json`,
    },
  },
}

module.exports = siteMetadata

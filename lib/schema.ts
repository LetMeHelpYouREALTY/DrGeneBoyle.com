import siteMetadata from '@/data/siteMetadata'
import siteIdentity from '@/data/siteIdentity'
import { siteMedia } from '@/data/siteMedia'
import { resolveMediaUrl } from '@/lib/cloudflare-images'

type FaqItem = {
  question: string
  answer: string
}

const place = {
  '@type': 'Place',
  address: {
    '@type': 'PostalAddress',
    addressLocality: siteIdentity.address.addressLocality,
    addressRegion: siteIdentity.address.addressRegion,
    addressCountry: siteIdentity.address.addressCountry,
  },
}

export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${siteMetadata.siteUrl}/about#person`,
    name: siteIdentity.name,
    alternateName: siteIdentity.alternateName,
    givenName: siteIdentity.givenName,
    familyName: siteIdentity.familyName,
    honorificSuffix: siteIdentity.honorificSuffix,
    jobTitle: siteIdentity.jobTitle,
    description: siteIdentity.description,
    url: `${siteMetadata.siteUrl}/about`,
    email: siteIdentity.email,
    telephone: siteIdentity.telephone,
    image: (() => {
      const headshot = siteMedia.eugeneBoyleHeadshot
      const resolved = resolveMediaUrl(headshot.cfImageId, headshot.local, headshot.social)
      return resolved.startsWith('http') ? resolved : `${siteMetadata.siteUrl}${resolved}`
    })(),
    homeLocation: place,
    worksFor: [
      {
        '@type': 'Organization',
        '@id': `${siteMetadata.siteUrl}/#organization`,
        name: siteIdentity.worksFor.name,
        url: siteIdentity.worksFor.url,
      },
      ...siteIdentity.additionalRoles.map((role) => ({
        '@type': 'OrganizationRole',
        roleName: role.name,
        description: role.description,
        worksFor: { '@type': 'Organization', name: role.organization },
      })),
    ],
    hasCredential: [
      ...siteIdentity.education.map((edu) => ({
        '@type': 'EducationalOccupationalCredential',
        name: edu.degree,
        credentialCategory: 'degree',
        recognizedBy: { '@type': 'EducationalOrganization', name: edu.school },
      })),
      ...siteIdentity.credentialRecords.map((credential) => ({
        '@type': 'EducationalOccupationalCredential',
        name: credential.name,
        credentialCategory: credential.category,
        identifier: credential.id,
        recognizedBy: { '@type': 'Organization', name: credential.issuer },
      })),
    ],
    memberOf: siteIdentity.memberships.map((name) => ({ '@type': 'Organization', name })),
    alumniOf: [...new Set(siteIdentity.education.map((edu) => edu.school))].map((name) => ({
      '@type': 'EducationalOrganization',
      name,
    })),
    knowsAbout: siteIdentity.knowsAbout,
    sameAs: siteIdentity.sameAs,
    identifier: [
      {
        '@type': 'PropertyValue',
        propertyID: 'ORCID',
        value: '0000-0002-0183-8740',
      },
    ],
  }
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${siteMetadata.siteUrl}/#organization`,
    name: siteIdentity.worksFor.name,
    description: siteIdentity.worksFor.description,
    url: siteIdentity.worksFor.url,
    telephone: siteIdentity.telephone,
    areaServed: siteIdentity.address.areaServed.map((name) => ({
      '@type': 'AdministrativeArea',
      name,
    })),
    employee: { '@id': `${siteMetadata.siteUrl}/about#person` },
    sameAs: [siteIdentity.worksFor.url],
  }
}

export function faqPageSchema(faqs: FaqItem[], pageUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    url: pageUrl,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }
}

export function definedTermSchema(
  term: string,
  description: string,
  pageUrl: string,
  setName: string
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTerm',
    name: term,
    description,
    url: pageUrl,
    inDefinedTermSet: {
      '@type': 'DefinedTermSet',
      name: setName,
      url: pageUrl.split('#')[0],
    },
  }
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${siteMetadata.siteUrl}${item.path}`,
    })),
  }
}

export function webPageSchema({
  title,
  description,
  path,
  image,
  type = 'WebPage',
}: {
  title: string
  description: string
  path: string
  image?: { src: string; alt: string }
  type?: 'WebPage' | 'ProfilePage'
}) {
  const pageUrl = `${siteMetadata.siteUrl}${path}`
  return {
    '@context': 'https://schema.org',
    '@type': type,
    name: title,
    description,
    url: pageUrl,
    isPartOf: { '@id': `${siteMetadata.siteUrl}/#website` },
    ...(type === 'ProfilePage'
      ? { mainEntity: { '@id': `${siteMetadata.siteUrl}/about#person` } }
      : {}),
    author: { '@id': `${siteMetadata.siteUrl}/about#person` },
    ...(image
      ? {
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: `${siteMetadata.siteUrl}${image.src}`,
            contentUrl: `${siteMetadata.siteUrl}${image.src}`,
            description: image.alt,
            name: image.alt,
            caption: image.alt,
          },
        }
      : {}),
  }
}

const boyle = {
  '@type': 'Person',
  '@id': `${siteMetadata.siteUrl}/about#person`,
  name: siteIdentity.name,
}

export const publicationSchemas = {
  '/blog/ctmt-attention-trail-making-dissertation': {
    '@context': 'https://schema.org',
    '@type': 'Thesis',
    '@id': `${siteMetadata.siteUrl}/publications#boyle-2024`,
    name: siteIdentity.publications[0].title,
    author: boyle,
    datePublished: siteIdentity.publications[0].date,
    inSupportOf: 'Ph.D. Clinical Psychology',
    sourceOrganization: { '@type': 'CollegeOrUniversity', name: 'Fielding Graduate University' },
    identifier: { '@type': 'PropertyValue', propertyID: 'ProQuest', value: '31761032' },
    url: 'https://www.proquest.com/openview/0c70556dac0d45f933c90922209e53c8/1',
    sameAs: siteIdentity.publications[0].url,
  },
  '/blog/motherhood-reimagined-smi-parenting': {
    '@context': 'https://schema.org',
    '@type': 'ScholarlyArticle',
    '@id': `${siteMetadata.siteUrl}/publications#mizock-2019`,
    headline: siteIdentity.publications[1].title,
    author: [
      { '@type': 'Person', name: 'Lauren Mizock' },
      { '@type': 'Person', name: 'Andrea Laurel Merg' },
      boyle,
      { '@type': 'Person', name: 'Elysse Kompaniez-Dunigan' },
    ],
    datePublished: '2019',
    pagination: '105-112',
    isPartOf: {
      '@type': 'PublicationIssue',
      issueNumber: '2',
      isPartOf: {
        '@type': 'PublicationVolume',
        volumeNumber: '42',
        isPartOf: { '@type': 'Periodical', name: 'Psychiatric Rehabilitation Journal' },
      },
    },
    identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: '10.1037/prj0000339' },
    sameAs: 'https://doi.org/10.1037/prj0000339',
  },
}

export function webSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteMetadata.siteUrl}/#website`,
    name: siteMetadata.title,
    url: siteMetadata.siteUrl,
    description: siteMetadata.description,
    publisher: { '@id': `${siteMetadata.siteUrl}/about#person` },
  }
}

export function serviceSchema({
  name,
  description,
  path,
  offerings,
}: {
  name: string
  description: string
  path: string
  offerings: { name: string; detail: string }[]
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${siteMetadata.siteUrl}${path}#service`,
    name,
    description,
    serviceType: 'Real estate acquisition advisory',
    provider: { '@id': `${siteMetadata.siteUrl}/#organization` },
    areaServed: ['California', 'Nevada'].map((state) => ({ '@type': 'State', name: state })),
    audience: { '@type': 'Audience', audienceType: 'Family offices and land developers' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name,
      itemListElement: offerings.map((item) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: item.name, description: item.detail },
      })),
    },
  }
}

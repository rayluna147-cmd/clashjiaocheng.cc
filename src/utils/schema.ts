import { SITE } from '@data/site';

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    alternateName: [SITE.shortName, SITE.englishName],
    url: SITE.url,
    logo: `${SITE.url}/favicon.svg`,
    description: SITE.defaultDescription,
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    alternateName: SITE.shortName,
    url: SITE.url,
    inLanguage: SITE.language,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE.url}/search/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.href.startsWith('http') ? item.href : `${SITE.url}${item.href}`,
    })),
  };
}

export function buildArticleSchema(opts: {
  type?: 'Article' | 'TechArticle' | 'HowTo' | 'DefinedTerm';
  title: string;
  description: string;
  url: string;
  pubDate: Date;
  updatedDate?: Date;
  author?: string;
  keywords?: string[];
}) {
  if (opts.type === 'DefinedTerm') {
    return {
      '@context': 'https://schema.org',
      '@type': 'DefinedTerm',
      name: opts.title,
      description: opts.description,
      url: opts.url,
      inDefinedTermSet: `${SITE.url}/wiki/`,
    };
  }

  return {
    '@context': 'https://schema.org',
    '@type': opts.type || 'TechArticle',
    headline: opts.title,
    description: opts.description,
    url: opts.url,
    inLanguage: SITE.language,
    datePublished: opts.pubDate.toISOString(),
    dateModified: (opts.updatedDate ?? opts.pubDate).toISOString(),
    author: {
      '@type': 'Organization',
      name: opts.author ?? SITE.author,
      url: SITE.url,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
      url: SITE.url,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE.url}/favicon.svg`,
      },
    },
    ...(opts.keywords && opts.keywords.length > 0
      ? { keywords: opts.keywords.join(', ') }
      : {}),
  };
}

export function buildFaqSchema(faqs: { q: string; a: string }[]) {
  if (!faqs || faqs.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

export function buildSoftwareSchema(opts: {
  name: string;
  description: string;
  os: string[];
  url: string;
  applicationCategory?: string;
  isFree?: boolean;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: opts.name,
    description: opts.description,
    operatingSystem: opts.os.join(', '),
    applicationCategory: opts.applicationCategory || 'UtilitiesApplication',
    url: opts.url,
    ...(opts.isFree
      ? {
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'CNY',
          },
        }
      : {}),
  };
}

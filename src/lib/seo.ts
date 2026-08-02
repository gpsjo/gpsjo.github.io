import { useEffect } from 'react'
import { site } from '@/site.config'

export interface SeoInput {
  title?: string
  description?: string
  /** Path only, e.g. "/case-studies/foo". Defaults to the current location. */
  path?: string
  image?: string
  type?: 'website' | 'article' | 'profile'
  publishedTime?: string
  tags?: string[]
  /** Additional JSON-LD injected as a <script type="application/ld+json">. */
  jsonLd?: Record<string, unknown>
  noindex?: boolean
}

function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.head.querySelector<HTMLMetaElement>(selector)
  if (!el) {
    el = document.createElement('meta')
    document.head.appendChild(el)
  }
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v)
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

const MANAGED_LD_ID = 'seo-jsonld'

/**
 * Head management for a client-rendered site.
 *
 * Crawlers that execute JavaScript (Google, Bing) read this. Crawlers that do not
 * fall back to the static tags in index.html, which are written to be a reasonable
 * description of the site as a whole. sitemap.xml and rss.xml are generated from
 * frontmatter at build time so every entry is discoverable without JS.
 */
export function useSeo(input: SeoInput) {
  const {
    title,
    description = site.positioning,
    path,
    image = site.defaultOgImage,
    type = 'website',
    publishedTime,
    tags,
    jsonLd,
    noindex,
  } = input

  const fullTitle = title ? `${title} — ${site.name}` : `${site.name} — ${site.role}`
  const url = `${site.url}${path ?? (typeof window !== 'undefined' ? window.location.pathname : '/')}`
  const imageUrl = image.startsWith('http') ? image : `${site.url}${image}`
  const serializedLd = jsonLd ? JSON.stringify(jsonLd) : null
  const serializedTags = tags?.join(',') ?? ''

  useEffect(() => {
    document.title = fullTitle

    upsertMeta('meta[name="description"]', { name: 'description', content: description })
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: fullTitle })
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: description })
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: type })
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: url })
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: imageUrl })
    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' })
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: fullTitle })
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description })
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: imageUrl })
    upsertMeta('meta[name="robots"]', { name: 'robots', content: noindex ? 'noindex,nofollow' : 'index,follow' })

    if (publishedTime) {
      upsertMeta('meta[property="article:published_time"]', {
        property: 'article:published_time',
        content: publishedTime,
      })
    }

    upsertLink('canonical', url)

    document.getElementById(MANAGED_LD_ID)?.remove()
    if (serializedLd) {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.id = MANAGED_LD_ID
      script.textContent = serializedLd
      document.head.appendChild(script)
    }

    return () => {
      document.getElementById(MANAGED_LD_ID)?.remove()
    }
  }, [fullTitle, description, url, imageUrl, type, publishedTime, serializedTags, serializedLd, noindex])
}

export function articleJsonLd(input: {
  title: string
  description: string
  path: string
  datePublished: string
  tags?: string[]
  wordCount?: number
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.title,
    description: input.description,
    datePublished: input.datePublished,
    dateModified: input.datePublished,
    wordCount: input.wordCount,
    keywords: input.tags?.join(', '),
    inLanguage: 'en-GB',
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${site.url}${input.path}` },
    author: { '@type': 'Person', name: site.name, url: site.url },
    publisher: { '@type': 'Person', name: site.name, url: site.url },
  }
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      item: `${site.url}${t.path}`,
    })),
  }
}

/**
 * Resolves whether hidden sections should be visible in this browser.
 *
 * Three ways in, checked in order:
 *   1. REVEAL_ALL in src/site.flags.ts — visible to everyone, permanently.
 *   2. ?preview=<PREVIEW_KEY> in the URL — unlocks and remembers in localStorage.
 *   3. A previously stored unlock.
 *
 * ?preview=off clears the stored unlock.
 *
 * Resolved once at module load rather than per render: the value cannot change
 * mid-session without a navigation, and a stable value keeps the content index
 * (which is built at module scope) consistent with the nav.
 */

import { HIDDEN_COLLECTIONS, HIDDEN_ENTRIES, HIDDEN_PAGES, PREVIEW_KEY, REVEAL_ALL } from '@/site.flags'

const STORAGE_KEY = 'gpsjo:preview'

function resolve(): boolean {
  if (REVEAL_ALL) return true
  if (typeof window === 'undefined') return false

  try {
    const param = new URLSearchParams(window.location.search).get('preview')

    if (param === PREVIEW_KEY) {
      window.localStorage.setItem(STORAGE_KEY, '1')
      return true
    }
    if (param === 'off') {
      window.localStorage.removeItem(STORAGE_KEY)
      return false
    }
    return window.localStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    // Private browsing or blocked storage — fail closed.
    return false
  }
}

/** True when hidden sections should be shown. */
export const previewMode = resolve()

/** True when the unlock came from the preview key rather than REVEAL_ALL — drives the banner. */
export const previewBannerVisible = previewMode && !REVEAL_ALL

export function isHiddenCollection(key: string): boolean {
  return !previewMode && HIDDEN_COLLECTIONS.includes(key)
}

export function isHiddenPage(path: string): boolean {
  return !previewMode && HIDDEN_PAGES.includes(path)
}

/** One entry, identified the way it is written in HIDDEN_ENTRIES: "<collection>/<slug>". */
export function isHiddenEntry(collection: string, slug: string): boolean {
  return !previewMode && HIDDEN_ENTRIES.includes(`${collection}/${slug}`)
}

/** For nav links: matches both hidden pages and hidden collection routes. */
export function isHiddenHref(href: string): boolean {
  if (previewMode) return false
  const root = '/' + href.replace(/^\//, '').split('/')[0]
  if (HIDDEN_PAGES.includes(root)) return true
  return HIDDEN_COLLECTIONS.some((c) => root === (c === 'thinking' ? '/ai-product-thinking' : `/${c}`))
}

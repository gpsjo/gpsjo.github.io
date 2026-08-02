import { collections } from './collections'
import { isHiddenHref } from './preview'

export interface NavLink {
  label: string
  href: string
  blurb?: string
}

export interface NavGroup {
  label: string
  /** Rendered as a dropdown on desktop, a section on mobile. */
  items: NavLink[]
}

/** Drops anything hidden by src/site.flags.ts. */
const visible = (items: NavLink[]) => items.filter((i) => !isHiddenHref(i.href))

/** Always visible. Keep this to five items — a header with eleven links reads as a sitemap. */
export const primaryNav: NavLink[] = visible([
  { label: 'Experience', href: '/experience' },
  { label: 'Built', href: '/live-products' },
  { label: 'About', href: '/about' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Writing', href: '/writing' },
])

/** Everything else lives behind one menu so the header stays quiet. */
export const libraryNav: NavGroup = {
  label: 'Library',
  items: visible([
    { label: collections.evaluations.label, href: '/evaluations', blurb: collections.evaluations.navBlurb },
    { label: collections.experiments.label, href: '/experiments', blurb: collections.experiments.navBlurb },
    { label: collections.research.label, href: '/research', blurb: collections.research.navBlurb },
    { label: collections.teardowns.label, href: '/teardowns', blurb: collections.teardowns.navBlurb },
    { label: collections.memos.label, href: '/memos', blurb: collections.memos.navBlurb },
    { label: collections.artifacts.label, href: '/artifacts', blurb: collections.artifacts.navBlurb },
    { label: 'AI Product Thinking', href: '/ai-product-thinking', blurb: 'A working reference for building with models' },
    { label: 'Toolkit', href: '/toolkit', blurb: 'What I actually use, and what for' },
  ]),
}

/** True when the Library menu has nothing left in it — the Header hides the trigger entirely. */
export const libraryNavVisible = libraryNav.items.length > 0

const footerGroups: { heading: string; items: NavLink[] }[] = [
  {
    heading: 'Work',
    items: [
      { label: 'Experience', href: '/experience' },
      { label: 'Built from scratch', href: '/live-products' },
      { label: 'Case Studies', href: '/case-studies' },
      { label: 'Product Artifacts', href: '/artifacts' },
    ],
  },
  {
    heading: 'Explorations',
    items: [
      { label: 'AI Evaluations', href: '/evaluations' },
      { label: 'AI Experiments', href: '/experiments' },
      { label: 'Research', href: '/research' },
      { label: 'Product Teardowns', href: '/teardowns' },
    ],
  },
  {
    heading: 'Thinking',
    items: [
      { label: 'AI Product Thinking', href: '/ai-product-thinking' },
      { label: 'Strategy Memos', href: '/memos' },
      { label: 'Writing', href: '/writing' },
      { label: 'About', href: '/about' },
    ],
  },
  {
    heading: 'Elsewhere',
    items: [
      { label: 'Résumé', href: '/resume' },
      { label: 'Toolkit', href: '/toolkit' },
      { label: 'Contact', href: '/contact' },
      { label: 'RSS', href: '/rss.xml' },
    ],
  },
]

/** Groups that empty out entirely are dropped, so the footer never shows a bare heading. */
export const footerNav = footerGroups
  .map((g) => ({ ...g, items: visible(g.items) }))
  .filter((g) => g.items.length > 0)

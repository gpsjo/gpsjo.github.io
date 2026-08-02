/**
 * Things I have built and deployed myself, end to end.
 *
 * Keep this list honest. `status`, `traction` and `metrics` are the fields a
 * recruiter reads, and inflating any of them is the fastest way to lose the
 * credibility the rest of the site is built on.
 *
 * Rules for this file:
 *   - `traction: null` renders as "Nothing meaningful to report yet." Use it.
 *   - Every number in `metrics` needs an `asOf` date on the product or a note
 *     saying where it came from. A number without a date decays into a lie.
 *   - `status: 'Live'` means a user who is not me can use it today.
 *     `'In progress'` means it is deployed but not doing the job yet.
 *     `'Planned'` means nothing exists — it renders as an explicit placeholder.
 *     `'Archived'` means I stopped. Say why. A killed project honestly explained
 *     is worth more than a live one with nothing to show.
 *
 * Order on the page is by status, not by hand: Live → In progress → Planned →
 * Archived. See STATUS_RANK below.
 */

export interface ProductMetric {
  label: string
  value: string
  /** Where the number came from, if it is not self-evident. */
  note?: string
}

export type ProductStatus = 'Live' | 'In progress' | 'Concept' | 'Planned' | 'Archived'

/** Display order on the Built page. Live work first, dead work last. */
export const STATUS_RANK: Record<ProductStatus, number> = {
  Live: 0,
  'In progress': 1,
  Concept: 2,
  Planned: 3,
  Archived: 4,
}

export interface LiveProduct {
  name: string
  /** Domain or short handle, shown next to the name. */
  handle?: string
  tagline: string
  description: string
  status: ProductStatus
  /** What I personally did. Be specific — "solo" is a claim worth making explicit. */
  role: string
  /** When the metrics below were last checked. */
  asOf?: string
  /** Headline numbers. Keep to three or fewer. */
  metrics?: ProductMetric[]
  /** Honest usage signal in prose. Use null while there is nothing meaningful to report. */
  traction: string | null
  stack: string[]
  links: { demo?: string; repo?: string; caseStudy?: string }
  /** What this exists to prove — the reason it is on a product portfolio at all. */
  thesis: string
  /** What I learned that I could not have learned by reading about it. */
  learned?: string
  /** For 'Archived': why it stopped. Renders in place of "Shipping next". */
  nextUp: string[]
}

const products: LiveProduct[] = [
  // ---------------------------------------------------------------------
  {
    name: 'toolDev',
    handle: 'tooldev.in',
    tagline: 'Offline-first developer utilities that load instantly and never see your data',
    description:
      'A set of free browser tools for the small jobs that interrupt a developer’s day: Base64 encode and decode, JSON formatting, XML validation, GZIP compression, text diff and regex testing. Everything runs client-side, so it works with no network and nothing you paste ever leaves your machine. Built solo and monetised with ads rather than a signup wall.',
    status: 'Live',
    role: 'Solo — product, build, deploy, SEO',
    asOf: 'August 2026',
    metrics: [
      { label: 'Tools shipped', value: '6', note: 'Base64, JSON, XML, GZIP, text diff, regex' },
      { label: 'Data leaving the browser', value: 'None', note: 'All processing is client-side' },
      { label: 'Signup required', value: 'No', note: 'Deliberate — the competitor friction is the account' },
    ],
    traction:
      'No usage figures published yet. Traffic is organic and search-led; I have not instrumented it well enough to quote a number I would defend, and I would rather say that than round one up.',
    stack: ['JavaScript', 'Client-side processing', 'PWA / offline', 'SEO', 'AdSense'],
    links: { demo: 'https://tooldev.in' },
    thesis:
      'Every tool here already exists a dozen times over. The bet is not on features — it is that the winning attribute in this category is trust plus speed: no account, no upload, no waiting, and a credible promise that your payload never leaves the browser. Client-side-only is a product decision that constrains the architecture, which is exactly the kind of trade-off I want to have made personally.',
    learned:
      'Choosing client-side-only closed off every feature that needs a server — saved snippets, shareable links, large file handling. I have wanted all three since. That is the cost of the positioning, and holding it is harder than choosing it.',
    nextUp: [
      'Analytics I can actually quote, so the traction line above stops being an apology',
      'JWT decoder and cron expression parser — the two most common things I reach elsewhere for',
      'Measure whether ads cost more in bounce than they return in revenue',
    ],
  },

  // ---------------------------------------------------------------------
  {
    name: 'This site',
    handle: 'gpsjo.github.io',
    tagline: 'A content engine for product work, deployed from source',
    description:
      'A static React application with an MDX content engine, generated feeds and structured data. Every published entry is a file; the index, sitemap, RSS feed and search index derive from frontmatter at build time, so publishing has exactly one step.',
    status: 'Live',
    role: 'Solo — design, build, deploy',
    traction: null,
    stack: ['React', 'TypeScript', 'Vite', 'MDX', 'Tailwind', 'GitHub Actions'],
    links: { demo: 'https://gpsjo.github.io', repo: 'https://github.com/gpsjo/gpsjo.github.io' },
    thesis:
      'Shipping and maintaining my own tooling makes me better at build-versus-buy calls, because I have felt the maintenance cost personally rather than estimated it.',
    nextUp: [
      'Static prerendering for non-JS crawlers',
      'Client-side search over the generated index',
      'Per-entry OG image generation',
    ],
  },

  // ---------------------------------------------------------------------
  // Visible placeholder. Replace or delete — do not let this sit here empty
  // for months, because an unfilled "next" slot ages badly.
  {
    name: 'Building next',
    tagline: 'Slot reserved for the next thing I ship',
    description:
      'Deliberately empty. I would rather show one honest gap than pad this page with concepts that were never built. When something is deployed and usable by someone who is not me, it replaces this card.',
    status: 'Planned',
    role: '—',
    traction: null,
    stack: [],
    links: {},
    thesis:
      'A portfolio that only shows finished work hides the part hiring managers actually care about: what you choose to work on next, and whether you finish it.',
    nextUp: ['Candidate: an evaluation harness for the AI experiments on this site, made usable by other people'],
  },

  // ---------------------------------------------------------------------
  {
    name: 'DelayRepay.Today',
    handle: 'delayrepay.today',
    tagline: 'A demand study for automated UK train delay compensation — run, answered, archived',
    description:
      'Not a product I shipped. A market study I built to answer one question: would UK rail passengers hand over a delay compensation claim to a third party? Rather than run a survey, I built the thing that would exist if the answer were yes — a positioning, an eligibility calculator, a content site and a signup flow — and measured whether anyone wanted it. Built solo end to end. The answer was weaker than the build cost justified, so I deprioritised it and archived the project.',
    status: 'Archived',
    role: 'Solo — market study, product, build, deploy',
    asOf: 'Study closed 2026',
    metrics: [
      { label: 'Signups', value: '32', note: 'Organic only, no paid acquisition' },
      { label: 'Acquisition spend', value: '£0', note: 'The constraint that makes the signal readable' },
      { label: 'Verdict', value: 'Not pursued', note: 'Signal too weak to justify building claim automation' },
    ],
    traction:
      '32 signups from organic traffic alone. Enough to say the framing lands with some commuters; nowhere near enough to justify the regulatory, payments and operator-integration work that real claim automation needs. I am reporting it as the small number it is.',
    stack: ['HTML/CSS/JS', 'Responsive UI', 'SEO', 'Static hosting'],
    links: { demo: 'https://delayrepay.today', caseStudy: '/case-studies/ai-delay-repay-assistant' },
    thesis:
      'Delay Repay is a problem I understand from both ends — I work on rail distribution, and the claim process fails for a reason product people should recognise: the money is owed, the rules are public, and the friction is entirely in the workflow. The study existed to test whether understanding a problem well is the same thing as there being a business in it. It is not.',
    learned:
      'Two things. The eligibility calculator, which I nearly cut as decoration, was what converted — people did not sign up because automation sounded useful, they signed up after seeing a specific number they were personally losing. And building the artefact was a better demand test than asking would have been, because a signup costs something and an opinion does not.',
    nextUp: [
      'Stopped because: 32 organic signups did not justify the regulatory, payments and operator-integration work that claim automation requires.',
      'Stopped because: the commercial model only works at volume, and nothing in the data suggested volume was reachable without paid acquisition I was not going to fund.',
      'Kept: the landing page stays up as the artefact of the study. The reasoning is in the case study.',
    ],
  },
]

/** Live work first, dead work last. */
export const liveProducts: LiveProduct[] = [...products].sort(
  (a, b) => STATUS_RANK[a.status] - STATUS_RANK[b.status],
)

/* -------------------------------------------------------------------------
 * TEMPLATE — copy this block, uncomment it, and fill it in for a new product.
 * Delete any field you cannot answer honestly rather than guessing at it.
 * -------------------------------------------------------------------------
 *
 * {
 *   name: 'Product name',
 *   handle: 'domain.com',
 *   tagline: 'One line. What it does, for whom.',
 *   description:
 *     'Two or three sentences. What it is, what you personally built, and what state it is actually in.',
 *   status: 'In progress',              // 'Live' | 'In progress' | 'Concept' | 'Planned'
 *   role: 'Solo — product, build, deploy',
 *   asOf: 'Month Year',                 // when the metrics below were last checked
 *   metrics: [
 *     { label: 'Monthly active users', value: '0', note: 'Source of the number' },
 *     { label: 'Stage', value: 'Pre-launch' },
 *     { label: 'Revenue', value: '£0' },
 *   ],
 *   traction: null,                     // null renders "Nothing meaningful to report yet."
 *   stack: ['Tech', 'Tech'],
 *   links: { demo: 'https://', repo: 'https://', caseStudy: '/case-studies/slug' },
 *   thesis: 'Why this is on a product portfolio at all — the bet it is testing.',
 *   learned: 'One thing you could not have learned by reading about it.',
 *   nextUp: ['Next change', 'Next change'],
 * },
 *
 * -------------------------------------------------------------------------
 * ANALYTICS SLOTS — drop real figures in here as you get them, then move them
 * into the `metrics` arrays above. Leaving them here unfilled is fine; leaving
 * a guess in `metrics` is not.
 *
 *   delayrepay.today
 *     Unique visitors (last 30d):  ____
 *     Waitlist conversion rate:    ____   (signups ÷ visitors)
 *     Calculator completion rate:  ____
 *     Top organic query:           ____
 *
 *   tooldev.in
 *     Unique visitors (last 30d):  ____
 *     Tool runs (last 30d):        ____
 *     Most-used tool:              ____
 *     Return visitor share:        ____
 *     Ad revenue (monthly):        ____
 * ------------------------------------------------------------------------- */

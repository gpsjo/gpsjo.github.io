/**
 * Single source of truth for identity, links and positioning.
 * Edit this file first — everything else reads from it.
 */

export const site = {
  url: 'https://gpsjo.github.io',
  name: 'Gurpreet Singh',
  shortName: 'GS',
  /** Shown under the name in the header and on the résumé. */
  role: 'Product Owner · Rail Distribution',
  /** One line. This is the 30-second test. */
  positioning:
    'Product Owner at Amadeus Labs, working directly with SBB in the Swiss competency centre. Three and a half years as an engineer on the same platform before that, then a year owning the Swedish rail market as Product Owner and Scrum Master.',
  location: 'Bengaluru, India',
  email: 'gurpreetsj071910@gmail.com',
  /** Set to null to hide the "Book a call" CTA until you have a link. */
  calendar: null as string | null,
  socials: {
    github: 'https://github.com/gpsjo',
    linkedin: 'https://www.linkedin.com/in/gpsjo',
    x: null as string | null,
  },
  /** Drop the PDF at public/resume/gurpreet-singh-resume.pdf for this link to work. */
  resumeFile: '/resume/gurpreet-singh-resume.pdf',
  /** Plausible/Umami/GA4 script src. Left null → no analytics loaded. */
  analytics: {
    provider: null as 'plausible' | 'umami' | 'ga4' | null,
    domain: 'gpsjo.github.io',
    scriptSrc: null as string | null,
    websiteId: null as string | null,
  },
  /** Swap to '/og/default.png' once you have exported a raster version (see README). */
  defaultOgImage: '/og/default.svg',
} as const

/**
 * The arc, rendered on the home page. Newest first — a reader wants to know
 * where I am before they care how I got here.
 */
export const arc = [
  {
    stage: 'Product Definition Analyst 2 / Product Owner · Amadeus Labs',
    period: 'Jan 2026 — present',
    thesis: 'Own requirements for SBB, working directly with the client.',
    detail:
      'Swiss market, inside the competency centre. I run discovery with SBB, write the functional specification, own the backlog, and contribute to OSDM, the open API standard European rail providers use to interoperate.',
  },
  {
    stage: 'Product Definition Analyst 2 + Scrum Master · Amadeus Labs',
    period: 'Jan 2025 — Dec 2025',
    thesis: 'Owned the Swedish rail market and ran the team that delivered it.',
    detail:
      'Single point of contact for Swedish functional knowledge — national standards, operational scenarios, regulatory constraints — while also facilitating for a cross-functional team of 10+. Holding both roles meant I watched the cost of my own vague acceptance criteria land in the sprint, usually within days.',
  },
  {
    stage: 'Software Development Engineer → SDE 2 · Amadeus Labs',
    period: 'Aug 2021 — Jan 2025',
    thesis: 'Built the ticketing and exchange systems I now write requirements for.',
    detail:
      'Front-end flows and backend services for Swiss and French rail distributors; promoted to SDE 2 in April 2024. Wrote a Python log analytics and alerting tool that caught a voucher extraction fault worth roughly €50,000. Ran maintenance rotations on production incidents and used Grafana to argue for specific fixes.',
  },
  {
    stage: 'RPA Developer · IBM, Kolkata',
    period: 'Jan 2020 — Jun 2020',
    thesis: 'First exposure to automating a process nobody had mapped.',
    detail:
      'Built robotic process automation for back-office workflows. The lesson that stuck: automating a process forces someone to finally write down what the process actually is, and that is usually where the real work turns out to be.',
  },
] as const

export type ArcStage = (typeof arc)[number]

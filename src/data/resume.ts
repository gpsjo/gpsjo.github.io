/**
 * Résumé data. Kept factual and in sync with the PDF.
 *
 * Rule for every bullet: state what was done and what happened. No claim here
 * should be one I cannot walk through in an interview.
 */

export interface ResumeRole {
  title: string
  org: string
  context: string
  period: string
  /** One sentence on the scope: teams, users, systems, money. */
  scope: string
  highlights: string[]
}

export const summary =
  'Product Owner at Amadeus Labs, working on rail distribution systems. I currently own functional requirements for SBB in the Swiss competency centre, working directly with the client, after a year owning the Swedish market as Product Owner and Scrum Master. I spent three and a half years as an engineer on the same platform before moving to the product side, which is why I can argue about feasibility rather than defer on it. Outside work I build and ship my own products: tooldev.in is live, and delayrepay.today was a demand study I ran and then archived.'

/** Newest first. */
export const roles: ResumeRole[] = [
  {
    title: 'Product Definition Analyst 2 / Product Owner',
    org: 'Amadeus Labs',
    context: 'SBB · Swiss market · competency centre',
    period: 'Jan 2026 — present',
    scope:
      'Own functional requirements for SBB inside the Swiss competency centre, working directly with the client.',
    highlights: [
      'Run discovery with SBB directly. Being in the room with the operator changes what gets built — a requirement negotiated face to face rarely survives in the shape it arrived in, and that is the point.',
      'Translate operator needs into functional specifications and user stories against Swiss market rules, regulatory constraints and the shared platform model.',
      'Own and prioritise the product backlog in JIRA; define objectives and dependencies for quarterly Program Increment planning across the Agile Release Train.',
      'Contribute to the Open Sales and Distribution Model (OSDM) community, working on API standardisation so European rail providers can interoperate.',
      'Work with QA and engineering leads on technical documentation, team training and risk assessment.',
    ],
  },
  {
    title: 'Product Definition Analyst 2 + Scrum Master',
    org: 'Amadeus Labs',
    context: 'Swedish rail market · dual role · team of 10+',
    period: 'Jan 2025 — Dec 2025',
    scope:
      'Single point of contact for Swedish rail functional knowledge and requirements, while also facilitating delivery for the cross-functional team that built them.',
    highlights: [
      'Owned functional knowledge for the Swedish market — national standards and operational scenarios — and translated it into specifications engineers could estimate without a follow-up meeting.',
      'Owned and prioritised the backlog in JIRA. Release sequencing over this period coincided with roughly a 25% increase in customer adoption and booking volumes.',
      'Led quarterly PI planning: objectives, 20+ sprints, and the cross-team dependencies that cause more slippage than scope does.',
      'As Scrum Master, ran ceremonies for a team of 10+. Sprint predictability improved by around 10%; the team averaged 91% of sprint commitments met.',
      'Cut roughly 20% off cycle time from development to release by making the engineering–QA–product handoff explicit in the workflow rather than assumed.',
    ],
  },
  {
    title: 'Software Development Engineer → Software Development Engineer 2',
    org: 'Amadeus Labs',
    context: 'Swiss and French rail distributors · full stack · promoted Apr 2024',
    period: 'Aug 2021 — Jan 2025',
    scope:
      'Built and maintained ticketing and exchange features used by Swiss and French rail distributors, across both front-end flows and backend services. Promoted to SDE 2 in April 2024.',
    highlights: [
      'Built a Python log analytics and alerting tool that surfaced a voucher extraction fault early enough to avoid roughly €50,000 in revenue loss. Recognised with the internal Pacesetter award.',
      'Ran maintenance rotations on high-priority production incidents affecting rail operations, including root cause analysis and follow-up.',
      'Monitored reliability through Grafana dashboards and used the metrics to argue for specific fixes rather than general hardening.',
      'Supported backlog grooming and bug triage — the habit that made the move to the product side an obvious one.',
    ],
  },
  {
    title: 'RPA Developer',
    org: 'IBM',
    context: 'Kolkata, India · back-office process automation',
    period: 'Jan 2020 — Jun 2020',
    scope: 'Built robotic process automation for back-office workflows.',
    highlights: [
      'Automated repetitive back-office processes, which meant first mapping what the process actually was — the documented version and the performed version were rarely the same.',
      'First exposure to the pattern I have worked on ever since: the automation is straightforward, and the definition of what to automate is where the difficulty lives.',
    ],
  },
]

/**
 * Products I built and deployed myself. Keep in sync with src/data/live-products.ts,
 * which holds the fuller version and the analytics slots.
 */
export const projects: { name: string; handle: string; url: string; period: string; note: string }[] = [
  {
    name: 'toolDev',
    handle: 'tooldev.in',
    url: 'https://tooldev.in',
    period: '2025 — present',
    note: 'Six offline-first developer utilities — Base64, JSON, XML, GZIP, text diff, regex. All processing is client-side, so nothing pasted in leaves the browser. Built solo and ad-supported, with no signup wall.',
  },
  {
    name: 'DelayRepay.Today',
    handle: 'delayrepay.today',
    url: 'https://delayrepay.today',
    period: '2026 · archived',
    note: 'A demand study for automated UK train delay compensation, run as a real landing page, eligibility calculator and content site rather than a survey. 32 signups with no paid acquisition — a signal too weak to justify building the claim automation, so I deprioritised and archived it. Built solo end to end.',
  },
]

export const capabilities = [
  {
    group: 'Product',
    items: [
      'Requirement analysis',
      'BRD / FSD authoring',
      'User stories & acceptance criteria',
      'Backlog management',
      'Stakeholder management',
      'Prototyping',
      'Product analytics & KPIs',
      'UML',
    ],
  },
  {
    group: 'Delivery',
    items: [
      'SAFe',
      'PI planning',
      'Agile / Scrum',
      'JIRA',
      'Confluence',
      'Incident management',
      'Root cause analysis',
    ],
  },
  {
    group: 'Technical',
    items: ['Python', 'SQL', 'REST APIs', 'JSON / XML', 'Git', 'Grafana', 'Excel', 'PLC', 'Generative AI'],
  },
]

export const education = [
  {
    qualification: 'B.Tech, Computer Science and Engineering',
    institution: 'Punjab Engineering College, Chandigarh, India',
    period: '2021',
    note: '',
  },
]

export const certifications: { name: string; issuer: string; year: string }[] = [
  { name: 'SAFe Scrum Master (6.0)', issuer: 'Scaled Agile', year: '2025' },
  { name: 'Certified SAFe 6 Practitioner', issuer: 'Scaled Agile', year: '2024' },
  { name: 'Becoming a Product Manager: A Complete Guide', issuer: 'Self-paced course', year: '' },
]

/** Internal recognition at Amadeus Labs. */
export const awards: { name: string; note: string }[] = [
  {
    name: 'Pacesetter',
    note: 'Voucher extraction fault caught early, avoiding roughly €50,000 in revenue loss.',
  },
  {
    name: 'Customer Catalyst',
    note: 'Product solutioning from scratch and holding sprint metrics through it.',
  },
  {
    name: 'Dream Squadron',
    note: 'Team award for delivering a project that ran into significant obstacles.',
  },
]

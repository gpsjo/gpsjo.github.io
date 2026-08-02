import {
  Beaker,
  BookOpen,
  Boxes,
  FileText,
  FlaskConical,
  Gauge,
  Layers,
  Microscope,
  PenLine,
  Ruler,
  type LucideIcon,
} from 'lucide-react'
import type { CollectionKey } from './content'

export interface CollectionMeta {
  key: CollectionKey
  route: string
  label: string
  /** Used in nav menus — must fit on one line. */
  navBlurb: string
  /** Index page headline. */
  title: string
  /** Index page standfirst. Two sentences maximum. */
  intro: string
  /** The honest framing: what this section is and is not. */
  disclosure?: string
  icon: LucideIcon
  /** Card density on the index page. */
  layout: 'feature' | 'list' | 'grid'
}

export const collections: Record<CollectionKey, CollectionMeta> = {
  'case-studies': {
    key: 'case-studies',
    route: 'case-studies',
    label: 'Case Studies',
    navBlurb: 'Self-directed product exercises, worked end to end',
    title: 'Case Studies',
    intro:
      'Long-form product exercises written the way I would brief a leadership team: the problem, the constraints, what I chose, what I rejected, and what it cost.',
    disclosure:
      'None of these shipped. They are self-directed exercises built on real domain knowledge, with modelled numbers rather than measured ones — the reasoning is the point, not the results. For work I was actually paid to do, see Experience.',
    icon: Layers,
    layout: 'feature',
  },
  evaluations: {
    key: 'evaluations',
    route: 'evaluations',
    label: 'AI Evaluations',
    navBlurb: 'Rubrics, datasets and results for model and prompt choices',
    title: 'AI Evaluations',
    intro:
      'Model choice is a product decision with a cost model attached. These set out the rubric, the dataset shape and the scoring method I would use to make that choice defensible rather than vibes-based.',
    disclosure:
      'Marked "Speculative": these are evaluation designs with illustrative figures, not results I have run at the scale described. The rubric and the reasoning are real; treat the numbers as worked examples. Nothing here is from my employer’s systems or data.',
    icon: Gauge,
    layout: 'list',
  },
  experiments: {
    key: 'experiments',
    route: 'experiments',
    label: 'AI Experiments',
    navBlurb: 'Small, timeboxed tests of what AI can and cannot do in PM work',
    title: 'AI Experiments',
    intro:
      'Short, timeboxed tests of a single question. Hypothesis, setup, prompt, result, and a verdict — including the ones where the answer was no.',
    disclosure:
      'Marked "Speculative": experiment designs with illustrative figures rather than results run at the scale described. Personal work, no employer data involved.',
    icon: FlaskConical,
    layout: 'list',
  },
  research: {
    key: 'research',
    route: 'research',
    label: 'Research',
    navBlurb: 'Deep reports on markets, adoption and the shape of AI products',
    title: 'Research',
    intro:
      'Deeper reports on where AI products are actually working, who is paying for them, and which assumptions the market has not tested yet.',
    disclosure:
      'Outside-in analysis from public sources and my own domain experience. Not company research, and not based on any internal data.',
    icon: Microscope,
    layout: 'feature',
  },
  teardowns: {
    key: 'teardowns',
    route: 'teardowns',
    label: 'Product Teardowns',
    navBlurb: 'How the best AI products are actually constructed',
    title: 'Product Teardowns',
    intro:
      'Close reading of products I use daily. Not feature lists — the strategy underneath, the metric it is optimising, and the bet it is making.',
    disclosure:
      'Outside-in reading of public products. I have no inside knowledge of any company discussed and no relationship with them.',
    icon: Ruler,
    layout: 'grid',
  },
  memos: {
    key: 'memos',
    route: 'memos',
    label: 'Strategy Memos',
    navBlurb: '"If I were PM at…" — vision, north star, roadmap, trade-offs',
    title: 'Strategy Memos',
    intro:
      'Written as if I already had the job. Vision, north star metric, sequenced roadmap, and the trade-offs I would defend in a review.',
    disclosure:
      'These are outside-in analyses built from public information. I have no internal data for any company discussed, and I flag where an assumption is load-bearing.',
    icon: BookOpen,
    layout: 'grid',
  },
  artifacts: {
    key: 'artifacts',
    route: 'artifacts',
    label: 'Product Artifacts',
    navBlurb: 'PRDs, one-pagers, RFCs, decision logs, journey maps',
    title: 'Product Artifacts',
    intro:
      'Working documents in the form I actually write them. PRDs, one-pagers, RFCs, opportunity solution trees, decision logs.',
    disclosure:
      'Written against the self-directed case studies, not against my employer’s products. Nothing here is a real internal document.',
    icon: FileText,
    layout: 'list',
  },
  writing: {
    key: 'writing',
    route: 'writing',
    label: 'Writing',
    navBlurb: 'Essays on product, AI and the craft of definition',
    title: 'Writing',
    intro: 'Essays on product judgement, AI product craft, and the parts of the job that do not fit in a framework.',
    disclosure: 'Opinion pieces. Where an example is illustrative rather than something I lived through, it says so.',
    icon: PenLine,
    layout: 'list',
  },
  thinking: {
    key: 'thinking',
    route: 'ai-product-thinking',
    label: 'AI Product Thinking',
    navBlurb: 'A working reference for building with models',
    title: 'AI Product Thinking',
    intro:
      'A working reference, not a glossary. Each entry gives the mental model, a framework I use, the trade-offs, and — the part usually missing — when not to use AI at all.',
    icon: Beaker,
    layout: 'grid',
  },
  experience: {
    key: 'experience',
    route: 'experience',
    label: 'Experience',
    navBlurb: 'Real roles at Amadeus Labs, written as decision records',
    title: 'Experience',
    intro:
      'The paid work. Three roles at Amadeus Labs, each written as a decision record rather than a responsibility list: the context, the constraint, what I chose, what it cost, and what I would do differently.',
    disclosure:
      'The only section describing work I was actually paid to do. Written to be useful without disclosing anything commercially sensitive.',
    icon: Boxes,
    layout: 'list',
  },
}

export const collectionList = Object.values(collections)

export function metaForRoute(route: string): CollectionMeta | undefined {
  return collectionList.find((c) => c.route === route)
}

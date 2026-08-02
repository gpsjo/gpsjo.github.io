/**
 * The AI Product Thinking taxonomy.
 *
 * This is a map of the territory, published incrementally. A topic listed here
 * with a matching MDX file in src/content/thinking/ becomes a link; everything
 * else renders as a visible gap. Showing the gaps is deliberate — it makes the
 * shelf honest and shows where the work is going.
 */

export interface ThinkingTopic {
  /** Matches the MDX filename in src/content/thinking/ when published. */
  slug: string
  label: string
  /** One line. What the entry answers. */
  question: string
}

export interface ThinkingGroup {
  id: string
  label: string
  intro: string
  topics: ThinkingTopic[]
}

export const thinkingGroups: ThinkingGroup[] = [
  {
    id: 'strategy',
    label: 'Strategy',
    intro:
      'Where AI actually creates defensible value, and where it is an expensive way to do something a rules engine already does.',
    topics: [
      {
        slug: 'ai-product-strategy',
        label: 'AI Product Strategy',
        question: 'What makes an AI feature a product rather than a demo?',
      },
      {
        slug: 'when-not-to-use-ai',
        label: 'When not to use AI',
        question: 'Which problems get worse when you add a model to them?',
      },
      {
        slug: 'ai-product-metrics',
        label: 'AI Product Metrics',
        question: 'What do you put on the dashboard when the output is non-deterministic?',
      },
      {
        slug: 'ai-adoption',
        label: 'AI Adoption',
        question: 'Why do users abandon AI features that objectively work?',
      },
      {
        slug: 'ai-pricing',
        label: 'AI Pricing',
        question: 'How do you price a product whose marginal cost is real and variable?',
      },
    ],
  },
  {
    id: 'design',
    label: 'Designing with models',
    intro: 'The interface is where probability meets a human who wanted an answer.',
    topics: [
      {
        slug: 'llm-product-design',
        label: 'LLM Product Design',
        question: 'How do you design an interaction whose output you cannot predict?',
      },
      { slug: 'ai-ux', label: 'AI UX', question: 'What does a good failure state look like?' },
      {
        slug: 'agentic-products',
        label: 'Agentic Products',
        question: 'When is autonomy a feature, and when is it a liability?',
      },
      {
        slug: 'human-in-the-loop',
        label: 'Human-in-the-loop',
        question: 'Where exactly should the human sit, and what are they actually checking?',
      },
      {
        slug: 'workflow-automation',
        label: 'Workflow Automation',
        question: 'Which parts of a workflow are worth automating, and which are load-bearing?',
      },
      {
        slug: 'multi-agent-systems',
        label: 'Multi-Agent Systems',
        question: 'Does splitting the problem across agents ever beat one good prompt?',
      },
    ],
  },
  {
    id: 'mechanics',
    label: 'Mechanics',
    intro: 'The parts a PM needs to understand well enough to argue with an engineer about.',
    topics: [
      {
        slug: 'context-engineering',
        label: 'Context Engineering',
        question: 'Why what you put in the window matters more than how you phrase it.',
      },
      {
        slug: 'prompt-engineering',
        label: 'Prompt Engineering',
        question: 'What survived contact with production, and what was folklore?',
      },
      { slug: 'rag', label: 'RAG', question: 'When does retrieval fix hallucination, and when does it hide it?' },
      {
        slug: 'embeddings',
        label: 'Embeddings',
        question: 'What semantic search is good at, and what it quietly fails at.',
      },
      { slug: 'memory', label: 'Memory', question: 'What should a product remember, and what should it forget?' },
      {
        slug: 'tool-calling',
        label: 'Tool Calling',
        question: 'How giving a model actions changes the risk profile of the product.',
      },
      {
        slug: 'mcp',
        label: 'MCP',
        question: 'What a standard integration protocol changes about product surface area.',
      },
      {
        slug: 'model-selection',
        label: 'Model Selection',
        question: 'How to pick a model without defaulting to the biggest one.',
      },
    ],
  },
  {
    id: 'trust',
    label: 'Trust and safety',
    intro: 'The work that decides whether anyone is allowed to ship your feature.',
    topics: [
      {
        slug: 'model-evaluation',
        label: 'Model Evaluation',
        question: 'How do you build a rubric that survives a stakeholder review?',
      },
      {
        slug: 'hallucinations',
        label: 'Hallucinations',
        question: 'How to measure them, and which ones actually matter.',
      },
      {
        slug: 'guardrails',
        label: 'Guardrails',
        question: 'Where to constrain the system, and what each constraint costs you.',
      },
      {
        slug: 'ai-trust',
        label: 'AI Trust',
        question: 'What earns a user’s trust back after the first wrong answer.',
      },
      {
        slug: 'responsible-ai',
        label: 'Responsible AI',
        question: 'The questions to ask before the compliance team asks them.',
      },
    ],
  },
  {
    id: 'economics',
    label: 'Economics',
    intro: 'Inference is a cost of goods sold. Most AI roadmaps are priced as if it is not.',
    topics: [
      {
        slug: 'llm-cost-optimisation',
        label: 'Cost Optimisation',
        question: 'Where the money actually goes, and the four levers that move it.',
      },
      {
        slug: 'latency',
        label: 'Latency',
        question: 'How much waiting a user will accept, and what buys their patience.',
      },
    ],
  },
]

export const allTopicSlugs = thinkingGroups.flatMap((g) => g.topics.map((t) => t.slug))

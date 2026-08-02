/**
 * The toolkit page is only interesting if it says what each tool is *for*
 * and how deep the usage goes. A logo wall proves nothing.
 */

export type Depth = 'Daily' | 'Weekly' | 'Project' | 'Evaluated'

export interface Tool {
  name: string
  /** The specific job. Never "for productivity". */
  usedFor: string
  depth: Depth
  /** An honest note — a limitation, a preference, or why it beat the alternative. */
  note?: string
}

export interface ToolGroup {
  id: string
  label: string
  intro: string
  tools: Tool[]
}

export const toolkit: ToolGroup[] = [
  {
    id: 'discovery',
    label: 'Discovery and definition',
    intro: 'Where requirements are found, argued about, and written down in a form engineers can build from.',
    tools: [
      {
        name: 'Jira',
        usedFor: 'Backlog, refinement flow, and the audit trail regulated delivery needs',
        depth: 'Daily',
        note: 'Good at traceability, bad at thinking. I never do discovery in a ticket.',
      },
      {
        name: 'Confluence',
        usedFor: 'Specifications, decision logs, and the single page a stakeholder can be pointed at',
        depth: 'Daily',
      },
      {
        name: 'Linear',
        usedFor: 'Personal project tracking and anything where cycle time matters more than reporting',
        depth: 'Weekly',
      },
      { name: 'Figma', usedFor: 'Reading designs closely enough to find the states nobody specified', depth: 'Weekly' },
      {
        name: 'Miro',
        usedFor: 'Opportunity solution trees, journey maps, and workshops where the artefact is the alignment',
        depth: 'Project',
      },
      {
        name: 'NotebookLM',
        usedFor: 'Interrogating a corpus of interview transcripts or regulatory documents without leaving citations behind',
        depth: 'Weekly',
        note: 'Strong grounding. I still verify every quote it attributes.',
      },
    ],
  },
  {
    id: 'data',
    label: 'Data and measurement',
    intro: 'If I cannot query it myself, I am dependent on someone else’s framing of the question.',
    tools: [
      { name: 'SQL', usedFor: 'Answering my own questions before asking an analyst to answer a better one', depth: 'Weekly' },
      { name: 'Python', usedFor: 'Scoring evaluation runs, cleaning survey data, and prototyping pipelines', depth: 'Weekly' },
      { name: 'Power BI', usedFor: 'Operational dashboards for stakeholders who live in Microsoft', depth: 'Project' },
      { name: 'Mixpanel', usedFor: 'Funnel and retention analysis on product usage', depth: 'Project' },
      { name: 'Amplitude', usedFor: 'Cohort behaviour and feature adoption curves', depth: 'Evaluated' },
      { name: 'GA4', usedFor: 'Acquisition and content performance', depth: 'Project' },
    ],
  },
  {
    id: 'models',
    label: 'Models and interfaces',
    intro: 'Used against real tasks, not benchmarks. Where I have measured a difference, it is written up in Evaluations.',
    tools: [
      {
        name: 'Claude',
        usedFor: 'Long-context document work, specification review, and anything where instruction adherence matters',
        depth: 'Daily',
      },
      {
        name: 'ChatGPT',
        usedFor: 'Fast exploration, structured extraction, and comparison baselines',
        depth: 'Daily',
      },
      { name: 'Gemini', usedFor: 'Very long inputs and multimodal tasks', depth: 'Weekly' },
      { name: 'Perplexity', usedFor: 'Sourced market research where I need the citation, not the summary', depth: 'Weekly' },
      {
        name: 'Cursor',
        usedFor: 'Building the prototypes that turn a specification into something a stakeholder can click',
        depth: 'Weekly',
      },
      { name: 'GitHub Copilot', usedFor: 'Inline completion when the shape of the code is already decided', depth: 'Weekly' },
    ],
  },
  {
    id: 'building',
    label: 'Building and evaluating',
    intro: 'The layer that separates having an opinion about a model from having a measurement.',
    tools: [
      { name: 'OpenAI API', usedFor: 'Direct model access for evaluation harnesses and prototypes', depth: 'Weekly' },
      { name: 'Anthropic API', usedFor: 'Same, plus tool-use and long-context experiments', depth: 'Weekly' },
      { name: 'OpenRouter', usedFor: 'Comparing models across providers behind one interface during an evaluation', depth: 'Project' },
      {
        name: 'Promptfoo',
        usedFor: 'Declarative prompt and model comparison with assertions that fail a build',
        depth: 'Project',
      },
      { name: 'Langfuse', usedFor: 'Tracing, cost attribution and prompt versioning across runs', depth: 'Project' },
      { name: 'LangSmith', usedFor: 'Dataset-backed evaluation runs and regression checks', depth: 'Evaluated' },
      { name: 'Google AI Studio', usedFor: 'Quick multimodal prototyping before committing to an API', depth: 'Project' },
      { name: 'Vertex AI', usedFor: 'Enterprise deployment paths where data residency is a constraint', depth: 'Evaluated' },
      {
        name: 'MCP',
        usedFor: 'Wiring tools into an assistant without writing a bespoke integration for each one',
        depth: 'Project',
      },
    ],
  },
]

export const depthLegend: Record<Depth, string> = {
  Daily: 'In my hands most working days',
  Weekly: 'Regular, non-trivial use',
  Project: 'Used properly on at least one full piece of work',
  Evaluated: 'Assessed in depth, not yet a habit',
}

/**
 * Scaffold a new content entry from a template.
 *   npm run new -- case-study "AI Delay Repay Assistant"
 *   npm run new -- teardown "Cursor"
 *
 * Types: case-study | evaluation | experiment | research | teardown | memo | artifact | essay | thinking | experience
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const contentDir = path.resolve(__dirname, '..', 'src', 'content')

const MAP = {
  'case-study': { dir: 'case-studies', template: '_templates/case-study.mdx' },
  evaluation: { dir: 'evaluations', template: '_templates/evaluation.mdx' },
  experiment: { dir: 'experiments', template: '_templates/experiment.mdx' },
  research: { dir: 'research', template: '_templates/research.mdx' },
  teardown: { dir: 'teardowns', template: '_templates/teardown.mdx' },
  memo: { dir: 'memos', template: '_templates/memo.mdx' },
  artifact: { dir: 'artifacts', template: '_templates/artifact.mdx' },
  essay: { dir: 'writing', template: '_templates/essay.mdx' },
  thinking: { dir: 'thinking', template: '_templates/thinking.mdx' },
  experience: { dir: 'experience', template: '_templates/experience.mdx' },
}

const [type, ...titleParts] = process.argv.slice(2)
const title = titleParts.join(' ')

if (!type || !title || !MAP[type]) {
  console.error(`Usage: npm run new -- <${Object.keys(MAP).join('|')}> "Title"`)
  process.exit(1)
}

const slug = title
  .toLowerCase()
  .replace(/[^a-z0-9\s-]/g, '')
  .trim()
  .replace(/\s+/g, '-')

const { dir, template } = MAP[type]
const templatePath = path.join(contentDir, template)
const targetDir = path.join(contentDir, dir)
const target = path.join(targetDir, `${slug}.mdx`)

if (!fs.existsSync(templatePath)) {
  console.error(`Template not found: ${templatePath}`)
  process.exit(1)
}
if (fs.existsSync(target)) {
  console.error(`Already exists: ${target}`)
  process.exit(1)
}

fs.mkdirSync(targetDir, { recursive: true })
const body = fs
  .readFileSync(templatePath, 'utf8')
  .replace(/^title:.*$/m, `title: '${title.replace(/'/g, "\\'")}'`)
  .replace(/^date:.*$/m, `date: '${new Date().toISOString().slice(0, 10)}'`)

fs.writeFileSync(target, body)
console.log(`Created src/content/${dir}/${slug}.mdx`)

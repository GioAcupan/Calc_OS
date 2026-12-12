import { foundations } from './review'
import { integration } from './integration'
import { curves } from './curves'
import { vectors } from './vectors'
import { multi } from './multi'
import { optimization } from './optimization'
import { extra } from './extra'

export interface Lesson {
  id: string
  question: string
  idea: string
  rule: string
  explain: string[]
  example: string
  steps: string[]
  trap: string
  apply: string
  recall: string
  answer: string
}
export const lessons: Record<string, Lesson> = {}
for (const source of [foundations, integration, curves, vectors, multi, optimization, extra]) {
  for (const block of source.trim().split(/\n\s*\n/)) {
    const [tag, question, idea, rule, ...lines] = block.split('\n')
    const id = tag.slice(1)
    const row = (prefix: string) => lines.find((l) => l.startsWith(prefix))!.slice(1)
    const [recall, answer] = row('~').split(/(?<=[?.])\|/)
    lessons[id] = {
      id,
      question,
      idea,
      rule,
      explain: lines.slice(
        0,
        lines.findIndex((l) => l.startsWith('?')),
      ),
      example: row('?'),
      steps: lines.filter((l) => l.startsWith('>')).map((l) => l.slice(1)),
      trap: row('!'),
      apply: row('@'),
      recall,
      answer,
    }
  }
}

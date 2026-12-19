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
  prompts: string[]
  steps: string[]
  trap: string
  apply: string
  recall: string
  answer: string
}
export function parseLessons(...sources: string[]) {
  const lessons: Record<string, Lesson> = {}
  for (const source of sources) {
    for (const block of source.trim().split(/\n\s*\n/)) {
      // A caret continues a passage on a new line. Each & question precedes its > worked step.
      const [tag, question, idea, rule, ...lines] = block
        .split(/\n(?!\^)/)
        .map((line) => line.replaceAll('\n^', '\n'))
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
        prompts: lines.filter((l) => l.startsWith('&')).map((l) => l.slice(1)),
        steps: lines.filter((l) => l.startsWith('>')).map((l) => l.slice(1)),
        trap: row('!'),
        apply: row('@'),
        recall,
        answer,
      }
    }
  }
  return lessons
}
export const lessons = parseLessons(foundations, integration, curves, vectors, multi, optimization, extra)

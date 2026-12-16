import { unitOf } from './review/catalog'
import { caseAt } from './practice/papers'
import { z } from 'zod'
import { lookup } from './data/course'
import { upgrade, kinds, type State } from './state'
const id = z.string().refine((k) => Object.hasOwn(lookup, k))
const num = z.number().nonnegative().finite()
const fields = z.object({ id, seed: num.int(), level: num.int().max(8) })
const validCase = (a: z.infer<typeof fields>) =>
  a.level === 8
    ? lookup[a.id]?.unit > 0
    : a.level === 7
      ? unitOf(a)?.id === a.id
      : a.level !== 6 || caseAt(a)?.id === a.id
const item = fields.refine(validCase)
const attempt = fields
  .extend({
    timed: z.boolean().optional(),
    at: num,
    ms: num,
    answer: z.string(),
    ok: z.boolean(),
    hint: z.boolean(),
    xp: num,
    tag: z.string().optional(),
  })
  .refine(validCase)
const run = z
  .object({
    uid: num.int(),
    kind: z.enum(Object.keys(kinds) as [string, ...string[]]),
    items: z.array(item).min(1).max(100),
    index: num.int(),
    start: num,
    deadline: num,
    entered: num,
    replies: z.record(z.string(), z.string()),
    flags: z.array(num.int()),
    hints: z.array(num.int()),
    results: z.array(attempt),
    end: num.optional(),
    focus: z.string(),
    elapsed: z.record(z.string(), num).optional(),
  })
  .refine((r) => r.index < r.items.length && r.results.length <= r.items.length)
const schema = z.object({
  version: z.literal(1),
  objective: z.object({ key: z.enum(['mid', 'final', 'core', 'ftc']), date: z.iso.date() }).nullable(),
  track: z.enum(['class', 'syllabus']),
  week: num.int().min(1).max(15),
  custom: z.record(z.string(), z.array(id).min(1).max(43)),
  guided: z.record(z.string(), z.object({ seed: num.int(), step: num.int().max(8) })),
  settings: z.object({
    welcomed: z.boolean(),
    readSize: num.int().min(16).max(25),
    focusReading: z.boolean(),
    texture: num.int().max(2),
    fxVolume: num.max(100),
    name: z.string().max(32),
    effects: z.boolean(),
    music: z.boolean(),
    volume: num.max(100),
    motion: z.boolean(),
    celebrate: z.boolean(),
    goal: num.max(100),
  }),
  mode: num.int().max(2),
  day: num.int().min(1).max(10),
  last: id.or(z.literal('')),
  opened: z.array(id),
  read: z.array(id),
  saved: z.array(id),
  notes: z.record(z.string(), z.string()),
  attempts: z.array(attempt),
  history: z.array(run),
  run: run.nullable(),
  grades: z.record(z.string(), z.string()),
  blocks: z.array(z.string()),
  timer: z.object({ end: num, left: num, duration: num }),
  labNotes: z.array(z.string()),
})
export function restore(body: string): State {
  const obj = JSON.parse(body)
  if (obj?.version !== 1 || !Array.isArray(obj.attempts) || !obj.settings) throw Error()
  return schema.parse(upgrade(obj)) as State
}

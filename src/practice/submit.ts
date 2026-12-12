import { get, complete, points, type Attempt } from '../state'
import { grade } from './answer'
import { generate } from './bank'
export function submit(expired = false) {
  const s = get(),
    r = s.run
  if (!r || !r.deadline) return
  if (expired && Date.now() < r.deadline) return
  const now = Math.min(r.deadline, Date.now())
  const answers: Attempt[] = r.items.map((item, i) => {
    const p = generate(item),
      answer = r.replies[i] ?? ''
    const ok = grade(p, answer).ok
    const ms = r.elapsed
      ? (r.elapsed[i] ?? 0) + (i === r.index ? Math.max(0, now - r.entered) : 0)
      : (now - r.start) / r.items.length
    return {
      ...item,
      timed: true,
      answer,
      at: now,
      ms,
      ok,
      hint: r.hints.includes(i),
      xp: points(item, ok, r.hints.includes(i), s.attempts),
    }
  })
  complete(r, answers, true)
}

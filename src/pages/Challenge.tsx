import { ArrowRight, CheckCircle2, Zap } from 'lucide-react'
import { dailyItem, dailyDone, start, useStudy, go } from '../state'
import { generate } from '../practice/bank'
import { MathText, Prose } from '../Math'
export default function Challenge() {
  const s = useStudy(),
    item = dailyItem(),
    q = generate(item),
    done = dailyDone(s)
  const session = s.history.find((r) => r.kind === 'daily' && r.items[0]?.seed === item.seed)
  return (
    <section className="card challenge">
      <div className="card-title">
        <h2>
          <Zap className="flash" size={21} fill="currentColor" />
          Daily challenge
        </h2>
        <span className="tag gold">{done ? 'Attempted' : '+' + [10, 15, 25][item.level] + ' XP'}</span>
      </div>
      <div className="challenge-tex">
        <MathText tex={q.tex} block />
      </div>
      <p>
        <Prose text={q.ask} />
      </p>
      <button className="btn tint1" onClick={() => (session ? go('results/' + session.uid) : start('daily'))}>
        {session ? (
          <>
            <CheckCircle2 />
            Review solution
          </>
        ) : (
          <>
            Solve challenge
            <ArrowRight size={17} />
          </>
        )}
      </button>
    </section>
  )
}

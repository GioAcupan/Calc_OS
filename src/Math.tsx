import { memo, useLayoutEffect, useRef } from 'react'
import katex from 'katex'

export const MathText = memo(function MathText({ tex, block = false }: { tex: string; block?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  const parts = block ? tex.split(/\\q?quad\s*/) : [tex]
  const html = parts
    .map((part) => katex.renderToString(part, { displayMode: block, throwOnError: false, trust: false }))
    .join('')
  useLayoutEffect(() => {
    if (!block || !ref.current) return
    const el = ref.current
    let last = 0
    const fit = () => {
      const width = el.clientWidth - 12
      if (width <= 0 || last === width) return
      last = width
      const items = Array.from(el.querySelectorAll<HTMLElement>('.katex-display'))
      items.forEach((item) => (item.style.fontSize = ''))
      const max = Math.max(...items.map((item) => item.scrollWidth), 1)
      const ratio = Math.max(0.68, Math.min(1, width / max))
      if (ratio < 1) items.forEach((item) => (item.style.fontSize = ratio + 'em'))
    }
    const observer = new ResizeObserver(fit)
    fit()
    observer.observe(el)
    document.fonts.ready.then(() => {
      last = 0
      fit()
    })
    return () => observer.disconnect()
  }, [block, tex])
  return (
    <span
      ref={ref}
      className={block ? 'formula' : 'inline-math'}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
})
export function Prose({ text }: { text: string }) {
  return <>{text.split('$').map((s, i) => (i % 2 ? <MathText key={i} tex={s} /> : s))}</>
}
export function InputHelp({ primitive }: { primitive: boolean }) {
  return (
    <details className="input-help">
      <summary>Answer format</summary>
      <p>
        {primitive
          ? 'Use x and include + C for the general family. The checker compares derivatives at 12 sample points. Check domains and reasoning on paper.'
          : 'Use exact values when possible. For decimals use a period and keep at least five significant figures and five places after the decimal point.'}
      </p>
      <p>
        Use <code>^</code> for powers, <code>*</code> for products and parentheses for grouped denominators.
        Try <code>sqrt(2)/3</code>, <code>2*pi</code>
        {primitive ? ' or ln(abs(x)) + C.' : '.'} Angles use radians. Functions include sin, cos, tan, sec,
        csc, cot, asin, acos, atan, exp, ln, sqrt, abs, sinh, cosh and tanh.
      </p>
    </details>
  )
}
export default MathText

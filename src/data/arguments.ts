import { arguments1 } from './arguments1'
import { arguments2 } from './arguments2'
import { arguments3 } from './arguments3'
export const argumentsByTopic: Record<
  string,
  {
    heading: string
    opening: string
    math: string
    middle: string
    closing: string
    claim: string
    truth: boolean
    proof: string
  }
> = {}
for (const source of [arguments1, arguments2, arguments3]) {
  for (const section of source.trim().split(/\n\s*\n/)) {
    const [tag, opening, math, middle, closing, proposal, proof] = section.split('\n')
    const [id, heading] = tag.slice(1).split('|')
    argumentsByTopic[id] = {
      heading,
      opening,
      math,
      middle,
      closing,
      claim: proposal.slice(1),
      truth: proposal.startsWith('+'),
      proof,
    }
  }
}

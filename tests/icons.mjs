import { Resvg } from '@resvg/resvg-js'
import { readFileSync, writeFileSync } from 'node:fs'
for (const width of [192, 512]) {
  const svg = readFileSync('public/mark.svg', 'utf8')
  writeFileSync(
    'public/app-' + width + '.png',
    new Resvg(svg, { fitTo: { mode: 'width', value: width } }).render().asPng(),
  )
}

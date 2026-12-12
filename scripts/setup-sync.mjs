// Print ONLY the verifier for the hosting environment. Keep the generated page off the web.
import { createHash, randomBytes } from 'node:crypto'
import { mkdirSync, writeFileSync } from 'node:fs'
const base = new URL(process.argv[2])
if (
  base.protocol !== 'https:' ||
  base.pathname !== '/' ||
  base.search ||
  base.hash ||
  base.username ||
  base.password
)
  throw Error('Provide the HTTPS origin for your site.')
const code = randomBytes(16).toString('hex')
const hash = (s) => createHash('sha256').update(s).digest('hex')
const folder = new URL('../.calcos-private/', import.meta.url)
mkdirSync(folder, { recursive: true, mode: 0o700 })
const page = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="referrer" content="no-referrer"><title>Pair your devices · CalcOS</title>
<style>body{margin:0;padding:8vh 7vw;background:#080e19;color:#f1f4fb;font:17px/1.65 system-ui}main{max-width:32em;margin:auto}h1{font:normal 46px Georgia;margin:20px 0}strong,summary{color:#80dafa}p,details{color:#c2cee1}a{padding:14px 20px;background:#80dafa;color:#081527;font-weight:bold;text-decoration:none;border-radius:10px;display:inline-block;margin:12px 0 24px}summary{cursor:pointer}code{overflow-wrap:anywhere;user-select:all;display:block;margin:12px 0}</style></head>
<body><main><strong>CalcOS · Private setup</strong><h1>Bring your progress with you.</h1>
<p>Open this link in the browser where you study. Confirm the connection, then choose <b>Pair phone</b> in Settings and scan the QR code with your phone camera.</p>
<a href="${base.origin}/#/connect/${code}" rel="noreferrer">Connect this browser →</a>
<details><summary>Show my recovery code</summary><code>${code.match(/.{4}/g).join('-')}</code>Enter this code in CalcOS under Settings → Cloud sync if you can’t scan the QR code.</details>
<p>Keep this file private. Anyone with it can read or change your progress. Keep a copy somewhere safe in case you lose both devices.</p></main></body></html>`
writeFileSync(new URL('Connect.html', folder), page, { flag: 'wx', mode: 0o600 })
process.stdout.write(hash(hash('calcos:access:' + code)))

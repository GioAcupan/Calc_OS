import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'
process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const host = '127.0.0.1'
const port = 4173
const url = 'http://127.0.0.1:4173/'
async function available() {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(2500) })
    return response.ok && (await response.text()).includes('CalcOS')
  } catch {
    return false
  }
}
let server
if (!(await available())) {
  const { preview } = await import('vite')
  server = await preview({ preview: { host, port, strictPort: true } })
  if (!(await available())) {
    server.httpServer.close()
    throw new Error('CalcOS did not start. Check dist and port 4173.')
  }
  console.log('Leave this window open during your session. Press Ctrl+C to stop.')
}
console.log('CalcOS is available at ' + url)
if (process.argv.includes('--check')) {
  server?.httpServer.close()
} else if (process.platform === 'win32') {
  const browser = spawn('explorer.exe', [url], { windowsHide: true, stdio: 'ignore' })
  browser.unref()
}

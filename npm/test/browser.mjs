import {createRequire} from 'node:module'
import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const {chromium} = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || 'playwright')
const server = createServer((req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname
  if (path === '/') {
    res.setHeader('Content-Type', 'text/html')
    return res.end(`<button>Play</button><script type=module>
      import * as k from "/index.js"
      import {proof} from "/test/check.mjs"
      window.proof = () => proof(k.say, window.lines, window.expected)
      k.speak("hello").then(() => window.blocked = "played", e => window.blocked = e.code)
      document.querySelector("button").onclick = () => k.speak("Hi.").then(() => window.done = true)
    </script>`)
  }
  if (!/^\/(index.js|core.js|voice.js|test\/check.mjs)$/.test(path)) return res.writeHead(404).end()
  res.setHeader('Content-Type', 'text/javascript')
  res.end(readFileSync(new URL('..' + path, import.meta.url)))
})
await new Promise(ok => server.listen(0, "127.0.0.1", ok))
let browser
try {
  browser = await chromium.launch({headless: true, args: ['--mute-audio']})
  const page = await browser.newPage()
  const errors = []
  page.on("pageerror", e => { errors.push(e); console.error(e) })
  let workers = 0
  page.on("worker", () => workers++)
  const load = n => readFileSync(new URL('../../test/' + n + '.txt', import.meta.url), 'utf8').trim().split(/\r?\n/)
  await page.addInitScript(data => Object.assign(window, data), {lines: load('sentences'), expected: load('expected')})
  await page.goto('http://127.0.0.1:' + server.address().port)
  assert.equal(await page.evaluate(() => window.blocked), 'GESTURE')
  await page.click("button")
  await page.waitForFunction(() => window.done)
  const result = await page.evaluate(() => window.proof())
  assert.equal(workers, 1)
  assert.deepEqual(errors, [])
  console.log('Chromium, autoplay rejected, click played, one worker,', result)
} finally { await browser?.close(); server.close() }

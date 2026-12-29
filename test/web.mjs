import {chromium} from "playwright"
import {createServer} from "node:http"
import {readFileSync} from "node:fs"
import {resolve, extname, sep} from "node:path"
import assert from "node:assert/strict"

const fixtures = key => readFileSync(new URL(key + ".txt", import.meta.url), "utf8").trim().split(/\r?\n/)
const lines = fixtures("sentences"), expected = fixtures("expected")
assert.equal(lines.length, 50)

export function serve(root) {
  const base = resolve(root)
  return (req, res) => {
    const path = new URL(req.url, "http://localhost").pathname
    const file = resolve(base, "." + (path === "/" ? "/index.html" : path))
    if (file.startsWith(base + sep)) {
      try {
        const data = readFileSync(file)
        const mime = {".html":"text/html", ".css":"text/css", ".json":"application/json", ".svg":"image/svg+xml"}
        return res.writeHead(200, {"Content-Type":mime[extname(file)] || "text/javascript"}).end(data)
      } catch (err) { if (err.code !== "ENOENT") throw err }
    }
    res.writeHead(404).end()
  }
}

export async function exercise(handler, {ssr, setup, launch, engine = chromium, csp, selector = 'button', path = "/"} = {}) {
  const server = createServer((req, res) => {
    if (csp) res.setHeader("Content-Security-Policy", csp)
    return handler(req,res)
  })
  await new Promise(done => server.listen(0, "127.0.0.1", done))
  const url = "http://127.0.0.1:" + server.address().port + path
  let browser
  try {
    if (ssr) {
      const html = await (await fetch(url)).text()
      assert.match(html, /<button[^>]*>Speak/)
      assert.match(html, /24000 Hz/)
      console.log("Server HTML includes Speak and 24000 Hz")
    }
    browser = launch ? await launch(url) : await engine.launch({headless:true, args:engine === chromium ? ["--mute-audio"] : []})
    const page = await browser.newPage()
    const errors = []
    page.on("pageerror", e => { console.error(e); errors.push(e) })
    page.on("console", e => { if (e.type() === "error") console.error(e.text()) })
    await page.addInitScript(() => {
      // Inspect exactly the samples submitted to Web Audio, then end the clip early.
      const start = AudioBufferSourceNode.prototype.start
      window.clips = []
      AudioBufferSourceNode.prototype.start = function(...args) {
        const data = this.buffer.getChannelData(0)
        let hash = 2166136261
        for (const f of data) {
          const v = f * 32768
          hash = Math.imul(hash ^ (v & 255), 16777619)
          hash = Math.imul(hash ^ ((v >> 8) & 255), 16777619)
        }
        window.clips.push([this.buffer.sampleRate, data.length, hash >>> 0])
        start.apply(this, args)
        this.stop(0)
      }
    })
    if (launch) await launch.navigate(page)
    else await page.goto(url, {waitUntil:"networkidle"})
    if (setup) await setup(page)
    for (const [i, text] of lines.entries()) {
      await page.locator("input").first().fill(text, {timeout:6000})
      await page.locator(selector).first().click({timeout:6000})
      await page.waitForFunction(n => window.clips.length > n, i, {timeout:10000})
      const [rate, len, hash] = await page.evaluate(i => window.clips[i], i)
      assert.equal(rate, 24000)
      assert.equal([i+1,len,hash].join(" "), expected[i])
    }
    assert.deepEqual(errors, [])
    console.log("50/50 Web Audio checks")
  } finally {
    await browser?.close()
    server.closeAllConnections()
    server.close()
  }
}

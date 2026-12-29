import {chromium} from "playwright"
import {exercise} from "../../test/web.mjs"
import {cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from "node:fs"
import {tmpdir} from "node:os"
import {join} from "node:path"
import assert from "node:assert/strict"
import "../example/build.mjs"

const tmp = mkdtempSync(join(tmpdir(),"kanti-extension-"))
const dir = join(tmp,"test-extension")
cpSync(new URL("../example/dist/", import.meta.url), dir, {recursive:true})
// A test tab cannot press the toolbar icon to grant activeTab. Grant only
// the fixture origin in the disposable copy, then open the actual popup page.
const manifest = JSON.parse(readFileSync(join(dir,"manifest.json")))
manifest.host_permissions = ["http://127.0.0.1/*"]
manifest.background = {service_worker:"identify.js"}
writeFileSync(join(dir,"identify.js"), "// Let Playwright discover this temporary extension ID.\n")
writeFileSync(join(dir,"manifest.json"), JSON.stringify(manifest))
let fixture, popup
async function launch(url) {
  const ctx = await chromium.launchPersistentContext(join(tmp,"profile"), {
    headless:true, channel:"chromium", executablePath:process.env.CHROMIUM_EXECUTABLE,
    args:["--mute-audio","--disable-extensions-except=" + dir,"--load-extension=" + dir]
  })
  try {
    const sw = ctx.serviceWorkers()[0] || await ctx.waitForEvent("serviceworker", {timeout:10000})
    popup = new URL("popup.html",sw.url()).href
    fixture = await ctx.newPage()
    await fixture.goto(url)
    await fixture.evaluate(() => window.getSelection().selectAllChildren(document.querySelector("p")))
    return ctx
  } catch (e) { await ctx.close(); throw e }
}
launch.navigate = async page => {
  await fixture.bringToFront()
  await page.goto(popup)
  await page.waitForFunction(() => !document.querySelector("button").disabled)
  assert.equal(await page.inputValue("input"),"Hello from the selection.")
  await page.bringToFront()
  console.log("Extension read the selected sentence")
}
try {
  await exercise((req,res) => res.writeHead(200,{"Content-Type":"text/html"}).end("<p>Hello from the selection.</p>"), {launch})
} finally { rmSync(tmp,{recursive:true}) }

import {verify} from "../../test/vite.mjs"
import assert from "node:assert/strict"
await verify(import.meta.url, {setup: async page => {
  await page.fill("input", " ")
  await page.click("button")
  assert.match(await page.locator("output").innerText(), /non-empty/)
}})

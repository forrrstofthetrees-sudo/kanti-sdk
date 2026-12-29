import "../example/build.mjs"
import {exercise, serve} from "../../test/web.mjs"
import assert from "node:assert/strict"
await exercise(serve("offline/example/dist"), {setup:async page => {
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => true))
  await page.context().setOffline(true)
  const response = await page.reload()
  assert(response.fromServiceWorker())
  assert.equal(await page.evaluate(() => navigator.onLine), false)
  console.log("Offline reload came from the service worker")
}})

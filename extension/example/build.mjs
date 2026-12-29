import {copyFileSync, mkdirSync, writeFileSync} from "node:fs"
import {workerSource} from "kanti-tts/browser"
const root = new URL(".", import.meta.resolve("kanti-tts/browser"))
const local = new URL(".", import.meta.url)
const out = new URL("dist/", local)
mkdirSync(out, {recursive:true})
for (const name of ["manifest.json", "popup.html", "popup.js"])
  copyFileSync(new URL(name, local), new URL(name, out))
for (const name of ["index.js", "core.js", "LICENSE", "NOTICE", "CMUDICT-LICENSE"])
  copyFileSync(new URL(name, root), new URL(name, out))
// Manifest V3 runs packaged worker code from an extension URL.
writeFileSync(new URL("voice.js", out), "export default null\n")
writeFileSync(new URL("worker.js", out), workerSource)

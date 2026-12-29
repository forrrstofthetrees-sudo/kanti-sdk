import {mkdirSync, readFileSync, writeFileSync} from "node:fs"
import {createHash} from "node:crypto"
const voice = new URL(".", import.meta.resolve("kanti-tts/browser"))
const local = new URL(".", import.meta.url)
const out = new URL("dist/", local)
mkdirSync(out, {recursive:true})
const hash = createHash("sha256")
for (const name of ["index.html","reader.js","index.js","core.js","voice.js","LICENSE","NOTICE","CMUDICT-LICENSE"]) {
  const bytes = readFileSync(new URL(name, ["reader.js","index.html"].includes(name) ? local : voice))
  hash.update(bytes)
  writeFileSync(new URL(name, out), bytes)
}
const worker = readFileSync(new URL("sw.js", local), "utf8")
writeFileSync(new URL("sw.js", out), worker.replace("VERSION_HASH", hash.update(worker).digest("hex")))

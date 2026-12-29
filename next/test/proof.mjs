import {exercise} from "../../test/web.mjs"
import next from "next"
import {resolve} from "node:path"
const app = next({dir:resolve("next/example"),dev:false})
try {
  await app.prepare()
  await exercise(app.getRequestHandler(), {ssr:true})
} finally { await app.close() }

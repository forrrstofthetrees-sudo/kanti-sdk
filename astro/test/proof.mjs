import {build} from "astro"
import {exercise, serve} from "../../test/web.mjs"
import {fileURLToPath} from "node:url"
const root = new URL("../example/", import.meta.url)
await build({root:fileURLToPath(root)})
await exercise(serve(fileURLToPath(new URL("dist/",root))), {ssr:true})

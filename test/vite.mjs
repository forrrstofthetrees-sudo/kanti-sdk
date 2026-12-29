import {build} from "vite"
import {fileURLToPath} from "node:url"
import {serve, exercise} from "./web.mjs"
export async function verify(test, options) {
  const root = fileURLToPath(new URL("../example/", test))
  await build({root, build:{emptyOutDir:true}})
  await exercise(serve(root + "dist"), options)
}

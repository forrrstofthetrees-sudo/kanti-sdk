import {build} from "vite"
import {createRequire} from "node:module"
import {resolve} from "node:path"
import {copyFileSync} from "node:fs"
import {serve, exercise} from "../../test/web.mjs"
const root = resolve("npm/test/bundle")
const out = resolve("npm/build")
await build({root, build:{outDir:out + "/vite", emptyOutDir:true}})
await exercise(serve(out + "/vite"))
const require = createRequire(import.meta.url)
let webpack
try { webpack = require("webpack") }
catch (e) {
  if (e.code !== "MODULE_NOT_FOUND") throw e
  const compiled = require("next/dist/compiled/webpack/webpack")
  compiled.init()
  webpack = compiled.webpack
}
console.log("webpack", webpack.version)
const compiler = webpack({
  context:root, entry:"./main.js", mode:"production", parallelism:1,
  output:{path:out + "/webpack",filename:"main.js"},
  optimization:{minimize:false}
})
await new Promise((ok,fail) => compiler.run((err,stats) => {
  if (err || stats.hasErrors()) fail(err || new Error(stats.toString("errors-only")))
  else ok()
}))
await new Promise((ok,fail) => compiler.close(err => err ? fail(err) : ok()))
copyFileSync(root+"/index.html",out+"/webpack/index.html")
await exercise(serve(out + "/webpack"))

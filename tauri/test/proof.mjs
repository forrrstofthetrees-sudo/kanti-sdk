import {verify} from "../../test/vite.mjs"
import Ajv from "ajv"
import {readFileSync} from "node:fs"
import {createRequire} from "node:module"
import {dirname,join} from "node:path"
import assert from "node:assert/strict"
import {webkit} from "playwright"
const load = file => JSON.parse(readFileSync(file,"utf8"))
const cli = dirname(createRequire(import.meta.url).resolve("@tauri-apps/cli"))
const schema = load(join(cli,"config.schema.json"))
const config = load("tauri/example/src-tauri/tauri.conf.json")
const check = new Ajv({strict:false,validateFormats:false,unicodeRegExp:false}).compile(schema)
assert(check(config), JSON.stringify(check.errors))
console.log("Tauri config valid", schema.$id)
await verify(import.meta.url, {engine:webkit, csp:config.app.security.csp})

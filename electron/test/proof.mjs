import {execFileSync} from "node:child_process"
import {verify} from "../../test/vite.mjs"
execFileSync(process.execPath, ["--check","electron/example/main.cjs"])
await verify(import.meta.url)

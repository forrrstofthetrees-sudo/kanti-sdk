import {readFileSync, writeFileSync} from 'node:fs'
import {gzipSync} from 'node:zlib'

const data = gzipSync(readFileSync('build/voice.wasm'), {level: 9})
const script = readFileSync('src/worker.js', 'utf8').replace('VOICE_BASE64', data.toString('base64'))
writeFileSync('voice.js', 'export default ' + JSON.stringify(script) + '\n')

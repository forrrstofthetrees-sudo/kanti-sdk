import {say, stream, speak, sampleRate, wav, KantiError} from "kanti-tts"
import {setWorkerURL} from "kanti-tts/browser"
setWorkerURL("worker.js")
const rate: 24000 = sampleRate
const audio: Uint8Array = wav(await say("Hello!", 0))
await stream("Hello", (x: Int16Array) => console.log(x.length))
await speak("Hello").catch((err: KantiError) => console.log(err.code))

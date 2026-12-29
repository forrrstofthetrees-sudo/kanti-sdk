import {Buffer} from "node:buffer"
import process from "node:process"
import {readFileSync, writeFileSync} from "node:fs"
import {say, stream, wav, speak} from "kanti-tts"
import assert from "node:assert/strict"

const lines = readFileSync("sentences.txt","utf8").trim().split(/\r?\n/)
assert.equal(lines.length,50)
for (const [i,text] of lines.entries()) {
  const expected = readFileSync(i + ".wav")
  const pcm = await say(text)
  assert.equal(Buffer.compare(wav(pcm), expected), 0, "say line " + (i+1))
  let offset = 44
  await stream(text, part => {
    const bytes = Buffer.from(part.buffer, part.byteOffset, part.byteLength)
    assert.equal(bytes.compare(expected.subarray(offset,offset+part.byteLength)),0,"stream line " + (i+1))
    offset += part.byteLength
  })
  assert.equal(offset,expected.length)
}
console.log("packed say and stream byte equality: 50/50 each")
if (process.platform === "darwin") {
  writeFileSync("player.wav","")
  await speak(lines[0])
  assert.deepEqual(readFileSync("player.wav"),readFileSync("0.wav"))
  console.log("speak player input matches")
}

// Built into a string so bundlers cannot rewrite the worker or its URLs.
async function run(listen, send) {
  const bytes = Uint8Array.from(atob("VOICE_BASE64"), c => c.charCodeAt(0))
  const input = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))
  let block, used
  function flush() {
    if (used) {
      const part = block.subarray(0, used)
      send(part, [part.buffer])
    }
    block = new Int16Array(4800)
    used = 0
  }
  function pcm(ptr, count) {
    if (used + count > block.length) flush()
    block.set(new Int16Array(x.memory.buffer, ptr, count), used)
    used += count
    if (used === block.length) flush()
  }
  const {instance} = await WebAssembly.instantiate(await new Response(input).arrayBuffer(), {env: {pcm}})
  const x = instance.exports
  x.voice_init()
  listen(({text, seed}) => {
    try {
      const bytes = new TextEncoder().encode(text)
      const start = x.__heap_base.value
      const need = start + bytes.length + 1 - x.memory.buffer.byteLength
      if (need > 0) x.memory.grow(Math.ceil(need / 65536))
      const view = new Uint8Array(x.memory.buffer, start)
      view.set(bytes)
      view[bytes.length] = 0
      used = 0
      flush()
      if (x.render(start, seed)) throw new Error("No speech. Enter English text.")
      flush()
      send(null)
    } catch (err) {
      send(String(err.message))
    }
  })
}

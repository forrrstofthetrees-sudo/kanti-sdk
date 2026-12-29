<script>
  import {speak} from "kanti-tts"
  let text = $state("Hello there.")
  let busy = $state(false)
  let error = $state("")
  async function read() {
    busy = true
    error = ""
    try { await speak(text) }
    catch (e) { error = e.message }
    finally { busy = false }
  }
</script>

<label>Text <input bind:value={text}></label>
<button disabled={busy} onclick={read}>{busy ? "Speaking…" : "Speak"}</button>
<output>{error}</output>

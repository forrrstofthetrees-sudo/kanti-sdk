import {ref} from "vue"
import {speak} from "kanti-tts"

export function useKanti() {
  const busy = ref(false)
  const error = ref("")
  async function read(text, seed) {
    busy.value = true
    error.value = ""
    try { await speak(text, seed) }
    catch (e) { error.value = e.message }
    finally { busy.value = false }
  }
  return {busy, error, read}
}

import {useCallback, useState} from "react"
import {speak} from "kanti-tts"

export function useKanti() {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const read = useCallback(async (text, seed) => {
    setBusy(true)
    setError("")
    try { await speak(text, seed) }
    catch (e) { setError(e.message) }
    finally { setBusy(false) }
  }, [])
  return {busy, error, read}
}

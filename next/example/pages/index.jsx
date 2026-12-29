import { useState } from "react"
import { speak, sampleRate } from "kanti-tts"

export function getServerSideProps() {
  return { props: { rate: sampleRate } }
}

export default function Reader({ rate }) {
  const [text, setText] = useState("Hello there.")
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  async function read() {
    setBusy(true)
    setError("")
    try { await speak(text) }
    catch (e) { setError(e.message) }
    finally { setBusy(false) }
  }
  return <main>
    <h1>Kanti Tiny</h1>
    <label>Text <input value={text} onChange={e => setText(e.target.value)} /></label>
    <button disabled={busy} onClick={read}>Speak</button>
    <output>{error || rate + " Hz"}</output>
  </main>
}

import {createSignal} from "solid-js"
import {render} from "solid-js/web"
import html from "solid-js/html"
import {speak} from "kanti-tts"

function Reader() {
  const [text, setText] = createSignal("Hello there.")
  const [busy, setBusy] = createSignal(false)
  const [error, setError] = createSignal("")
  async function read() {
    setBusy(true)
    setError("")
    try { await speak(text()) }
    catch (e) { setError(e.message) }
    finally { setBusy(false) }
  }
  return html`<section>
    <label>Text <input value=${text} onInput=${e => setText(e.target.value)}></label>
    <button disabled=${busy} onClick=${read}>${() => busy() ? "Speaking…" : "Speak"}</button>
    <output>${error}</output>
  </section>`
}
render(Reader, document.querySelector("main"))

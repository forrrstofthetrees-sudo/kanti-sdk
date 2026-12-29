import React, {useState} from "react"
import {createRoot} from "react-dom/client"
import {useKanti} from "./useKanti.js"

function Reader() {
  const [text, setText] = useState("Hello there.")
  const {busy, error, read} = useKanti()
  return <>
    <label>Text <input value={text} onChange={e => setText(e.target.value)} /></label>
    <button disabled={busy} onClick={() => read(text)}>{busy ? "Speaking…" : "Speak"}</button>
    <output>{error}</output>
  </>
}
createRoot(document.querySelector("main")).render(<Reader />)

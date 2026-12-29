import {speak} from "kanti-tts"
const button = document.querySelector("button")
button.onclick = async () => {
  button.disabled = true
  try { await speak(document.querySelector("input").value) }
  finally { button.disabled = false }
}

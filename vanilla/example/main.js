import {speak} from "kanti-tts"

const button = document.querySelector("button")
const result = document.querySelector("output")
button.onclick = async () => {
  button.disabled = true
  result.textContent = "Speaking…"
  try {
    await speak(document.querySelector("input").value)
    result.textContent = ""
  } catch (error) {
    result.textContent = error.message
  } finally {
    button.disabled = false
  }
}

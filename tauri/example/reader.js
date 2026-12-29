import {speak} from "kanti-tts"
const play = document.querySelector("button")
const message = document.querySelector("output")
play.onclick = async () => {
  play.disabled = true
  message.value = "Speaking…"
  try { await speak(document.querySelector("input").value); message.value = "Done" }
  catch (e) { message.value = e.message }
  finally { play.disabled = false }
}

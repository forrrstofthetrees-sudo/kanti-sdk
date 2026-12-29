import {speak} from "./index.js"

const button = document.querySelector("button")
const output = document.querySelector("output")
button.onclick = async () => {
  output.value = "Speaking…"
  button.disabled = true
  try { await speak(document.querySelector("input").value); output.value = "" }
  catch (error) { output.value = error.message }
  finally { button.disabled = false }
}

const status = document.querySelector("p")
try {
  await navigator.serviceWorker.register("./sw.js")
  await navigator.serviceWorker.ready
  status.textContent = "Ready offline"
} catch (error) { status.textContent = error.message }

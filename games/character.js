import "./character.css"

// Keep each renderer's frame loop free while a worker makes the voice.
export function character(name, speak) {
  const button = document.querySelector("button")
  const label = document.querySelector("strong")
  const status = document.querySelector("output")
  const input = document.querySelector("input")
  label.textContent = "Talk to " + name
  button.disabled = false
  button.onclick = async () => {
    status.value = ""
    button.disabled = true
    label.textContent = name + " is speaking…"
    try { await speak(input.value) }
    catch (e) { status.value = e.message }
    finally {
      label.textContent = "Talk to " + name
      button.disabled = false
    }
  }
  return () => button.disabled
}

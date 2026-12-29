import {setWorkerURL, speak} from "./index.js"
setWorkerURL(chrome.runtime.getURL("worker.js"))
const text = document.querySelector("input")
const button = document.querySelector("button")
const status = document.querySelector("output")
try {
  const [tab] = await chrome.tabs.query({active:true, currentWindow:true})
  const [frame] = await chrome.scripting.executeScript({
    target:{tabId:tab.id},
    func:() => {
      const field = document.activeElement
      if (field?.type !== "password" && typeof field?.selectionStart === "number")
        return field.value.slice(field.selectionStart, field.selectionEnd)
      return window.getSelection()?.toString() || ""
    }
  })
  text.value = frame.result
  if (!text.value) status.value = "Select text on a page or type a sentence."
} catch {
  status.value = "Cannot read this page. Type a sentence here."
}
button.disabled = false
button.onclick = async () => {
  button.disabled = true
  status.value = "Speaking…"
  try { await speak(text.value); status.value = "" }
  catch (error) { status.value = error.message }
  finally { button.disabled = false }
}

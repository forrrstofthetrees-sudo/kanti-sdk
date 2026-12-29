import "kanti-tts/element"

const line = document.querySelector("input")
const voice = document.querySelector("kanti-say")
function update() { voice.setAttribute("text", line.value) }
line.addEventListener("input", update)
update()

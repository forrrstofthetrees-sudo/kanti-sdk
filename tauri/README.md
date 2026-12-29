# Kanti Tiny for Tauri

Set up the Tauri 2 desktop prerequisites and Rust. Run `npm install` and `npm start` in `example`. The webview runs the voice in a worker. Type a line and press Speak.

```js
import { speak } from "kanti-tts"
const input = document.querySelector("input")
const play = document.querySelector("button")
input.value = "Good morning."
play.onclick = () => speak(input.value)
```

Build the frontend from source with `npm run build`. Run `npm run desktop` to generate the icons and build the desktop executable.

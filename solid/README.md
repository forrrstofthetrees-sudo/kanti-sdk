# Kanti Tiny with Solid

Run `npm install` and `npm run dev` in `example`. Enter English text and press Speak.

```js
import { createSignal } from "solid-js"
import { speak } from "kanti-tts"
const [text] = createSignal("Hello.")
const button = document.querySelector("button")
button.onclick = () => speak(text())
```

Build from source with `npm run build` in `example`.

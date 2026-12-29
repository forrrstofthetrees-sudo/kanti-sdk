# Kanti Tiny with plain JavaScript

Run `npm install` and `npm run dev` in `example`. Enter English text and press Speak.

```js
import { speak } from "kanti-tts"
const button = document.querySelector("button")
button.onclick = async () => {
  await speak("Hello.")
}
```

Build from source with `npm run build` in `example`.

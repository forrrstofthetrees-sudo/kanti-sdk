# Kanti Tiny with PixiJS

Run `npm install` and `npm run dev` in `example`. Enter English text and press Talk to Fern. The shared button in `games/character.js` calls the voice. The PixiJS scene animates Fern during playback.

```js
import { speak } from "kanti-tts"
const button = document.querySelector("button")
button.onclick = async () => {
  await speak("Follow me to the hidden garden.")
}
```

Build from source with `npm run build` in `example`.

# Kanti Tiny with Three.js

Run `npm install` and `npm run dev` in `example`. Enter English text and press Talk to Orbit. The shared button in `games/character.js` calls the voice. The Three.js scene animates Orbit during playback.

```js
import { speak } from "kanti-tts"
const button = document.querySelector("button")
button.onclick = async () => {
  await speak("We have a clear path to the moon.")
}
```

Build from source with `npm run build` in `example`.

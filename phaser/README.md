# Kanti Tiny with Phaser

Run `npm install` and `npm run dev` in `example`. Enter English text and press Talk to Pip. The shared button in `games/character.js` calls the voice. The Phaser scene animates Pip during playback.

```js
import { speak } from "kanti-tts"
const button = document.querySelector("button")
button.onclick = async () => {
  await speak("I can see the whole valley from here.")
}
```

Build from source with `npm run build` in `example`.

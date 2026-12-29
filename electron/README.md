# Kanti Tiny for Electron

Run `npm install` and `npm start` in `example`. Type a sentence and click Speak. The sandboxed renderer hosts the worker. It needs no Node access.

```js
import "kanti-tts/element"
const input = document.querySelector("input")
const voice = document.querySelector("kanti-say")
input.oninput = () => voice.setAttribute("text", input.value)
voice.setAttribute("text", input.value)
```

Build the renderer from source with `npm run build`. Vite emits relative asset paths for `loadFile`.

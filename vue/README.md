# Kanti Tiny with Vue

Run `npm install` and `npm run dev` in `example`. Enter English text and press Speak.

```js
import { useKanti } from "./useKanti.js"
const { read, busy } = useKanti()
const button = document.querySelector("button")
button.onclick = () => read("Hello.")
button.disabled = busy.value
```

Build from source with `npm run build` in `example`.

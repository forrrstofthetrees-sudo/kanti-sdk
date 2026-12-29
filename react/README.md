# Kanti Tiny with React

Run `npm install` and `npm run dev` in `example`. Enter English text and press Speak.

```jsx
import { useKanti } from "./useKanti.js"
function Reader() {
  const { read, busy } = useKanti()
  return <button disabled={busy} onClick={() => read("Hello.")}>Speak</button>
}
```

Build from source with `npm run build` in `example`.

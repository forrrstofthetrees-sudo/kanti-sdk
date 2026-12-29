# Next.js

From `example`, run `npm install` and `npm run dev`. The Pages Router renders the sample rate on the server. Speech starts in the browser on click.

```jsx
import { speak } from "kanti-tts"
export default function Reader() {
  const read = () => speak("Good morning.")
  return <button onClick={read}>Speak</button>
}
```

Build from source with `npm run build` in `example`. For the App Router put the button in a client component.

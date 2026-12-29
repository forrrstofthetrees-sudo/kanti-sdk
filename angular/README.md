# Kanti Tiny with Angular

Run `npm install` and `npm run dev` in `example`. Enter English text and press Speak.

```ts
import { inject } from "@angular/core"
import { Voice } from "./voice"
export class Reader {
  voice = inject(Voice)
  read() { return this.voice.speak("Hello.") }
}
```

Build from source with `npm run build` in `example`.

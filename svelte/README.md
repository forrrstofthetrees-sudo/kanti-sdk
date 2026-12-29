# Kanti Tiny with Svelte

Run `npm install` and `npm run dev` in `example`. Enter English text and press Speak.

```svelte
<script>
  import { speak } from "kanti-tts"
  let text = $state("Hello.")
</script>
<button onclick={() => speak(text)}>Speak</button>
```

Build from source with `npm run build` in `example`.

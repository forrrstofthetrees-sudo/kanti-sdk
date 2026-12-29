# Kanti Tiny with Astro

Run `npm install` and `npm run dev` in `example`. The page includes the sample rate at build time. A browser script reads your text on click.

```astro
<button>Speak</button>
<script>
  import { speak } from "kanti-tts"
  document.querySelector("button")!.onclick = () => speak("Hello.")
</script>
```

Build from source with `npm run build` in `example`.

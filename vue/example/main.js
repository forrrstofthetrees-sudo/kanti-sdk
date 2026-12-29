import {createApp, ref} from "vue/dist/vue.esm-bundler.js"
import {useKanti} from "./useKanti.js"

createApp({
  setup() {
    return {text: ref("Hello there."), ...useKanti()}
  },
  template: `
    <label>Text <input v-model="text"></label>
    <button :disabled="busy" @click="read(text)">{{ busy ? "Speaking…" : "Speak" }}</button>
    <output>{{ error }}</output>`
}).mount("main")

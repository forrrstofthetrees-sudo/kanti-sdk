import "@angular/compiler"
import {Component, inject, provideZonelessChangeDetection, signal} from "@angular/core"
import {bootstrapApplication} from "@angular/platform-browser"
import {Voice} from "./voice"

@Component({
  selector: "voice-reader",
  standalone: true,
  template: `
    <label>Text <input #line value="Hello there."></label>
    <button [disabled]="busy()" (click)="read(line.value)">{{ busy() ? 'Speaking…' : 'Speak' }}</button>
    <output>{{ error() }}</output>`
})
class Reader {
  private voice = inject(Voice)
  busy = signal(false)
  error = signal("")
  async read(text: string) {
    this.busy.set(true)
    this.error.set("")
    try { await this.voice.speak(text) }
    catch (e) { this.error.set(e instanceof Error ? e.message : String(e)) }
    finally { this.busy.set(false) }
  }
}
bootstrapApplication(Reader, {providers:[provideZonelessChangeDetection()]})

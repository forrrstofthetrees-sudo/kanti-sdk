import {Injectable} from "@angular/core"
import {say, stream, speak, sampleRate} from "kanti-tts"

@Injectable({providedIn:"root"})
export class Voice {
  readonly sampleRate = sampleRate
  readonly say = say
  readonly stream = stream
  readonly speak = speak
}

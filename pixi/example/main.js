import {Application, Container, Graphics} from "pixi.js"
import {speak} from "kanti-tts"
import {character} from "../../games/character.js"

const app = new Application()
await app.init({
  canvas:document.querySelector("canvas"), width:340, height:244,
  preference:"webgl", antialias:true, backgroundAlpha:0
})
const fern = new Container()
fern.position.set(170,142)
app.stage.addChild(new Graphics().ellipse(170,214,76,10).fill(0x121c30), fern)
const leaves = new Graphics()
leaves.moveTo(0,-50).quadraticCurveTo(-65,-44,-60,-99).quadraticCurveTo(-5,-99,0,-50).fill(0x57c89d)
leaves.moveTo(0,-48).quadraticCurveTo(-5,-117,63,-108).quadraticCurveTo(55,-56,0,-48).fill(0xb0ef7d)
const body = new Graphics().roundRect(-78,-62,156,124,52).fill(0xffdf99)
for (const x of [-1,1]) {
  body.ellipse(x*30,-7,7,10).fill(0x34254c)
  body.ellipse(x*49,11,11,6).fill(0xf38a77)
}
const mouth = new Graphics().ellipse(0,0,11,4).fill(0x442049)
mouth.y = 16
fern.addChild(leaves,body,mouth)
const talking = character("Fern",speak)
app.ticker.add(({lastTime:t}) => {
  fern.rotation = 0.05 * Math.sin(t / 300)
  leaves.rotation = 0.06 * Math.sin(t / 240)
  mouth.scale.y = talking() ? 1 + 2 * Math.abs(Math.sin(t / 75)) : 1
})

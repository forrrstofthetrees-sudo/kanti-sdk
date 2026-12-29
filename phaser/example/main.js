import Phaser from "phaser"
import {speak} from "kanti-tts"
import {character} from "../../games/character.js"

class Lookout extends Phaser.Scene {
  create() {
    const sky = this.add.graphics()
    sky.fillStyle(0x334365).fillTriangle(0,218,56,105,190,218)
      .fillTriangle(120,218,280,90,350,218).fillRect(0,218,340,26)
    sky.fillStyle(0xffdf9a).fillCircle(276,44,16)
    this.add.ellipse(170,211,121,16,0x131e33)
    this.pip = this.add.container(170,131)
    const body = this.add.graphics()
    body.fillStyle(0xfa995e).fillTriangle(-65,-17,-61,-86,-18,-52)
      .fillTriangle(65,-17,61,-86,18,-52).fillRoundedRect(-68,-58,136,127,46)
    body.fillStyle(0xffebc8).fillEllipse(0,21,118,77)
    body.fillStyle(0x1d2337).fillCircle(-26,-2,7).fillCircle(26,-2,7)
    body.fillStyle(0xf26e61).fillEllipse(-43,15,19,10).fillEllipse(43,15,19,10)
    this.mouth = this.add.ellipse(0,23,19,6,0x412742)
    this.pip.add([body,this.mouth])
    this.talking = character("Pip", speak)
  }
  update(time) {
    this.pip.y = 131 + 3 * Math.sin(time / 400)
    this.mouth.scaleY = this.talking() ? 1 + 2 * Math.abs(Math.sin(time / 85)) : 1
  }
}
new Phaser.Game({
  type:Phaser.CANVAS, canvas:document.querySelector("canvas"),
  width:340, height:244, backgroundColor:"#202c46", scene:Lookout,
  audio:{noAudio:true}, input:{mouse:false,touch:false,keyboard:false}
})

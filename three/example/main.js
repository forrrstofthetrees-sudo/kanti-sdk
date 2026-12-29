import * as THREE from "three"
import {speak} from "kanti-tts"
import {character} from "../../games/character.js"

const renderer = new THREE.WebGLRenderer({canvas:document.querySelector("canvas"), antialias:true, alpha:true})
renderer.setSize(340,244,false)
const scene = new THREE.Scene()
const camera = new THREE.OrthographicCamera(-1.7,1.7,1.22,-1.22,0.1,20)
camera.position.z = 5
const light = new THREE.DirectionalLight(0xfff1d9, 3)
light.position.set(-3,4,5)
const head = new THREE.Group()
scene.add(head, new THREE.HemisphereLight(0xffffff,0x95aeff,1.6), light)
const sphere = new THREE.SphereGeometry(1,32,24)
function part(color, pos, scale) {
  const mesh = new THREE.Mesh(sphere, new THREE.MeshStandardMaterial({color, roughness:0.35}))
  mesh.position.set(...pos)
  mesh.scale.set(...scale)
  head.add(mesh)
  return mesh
}
part(0x97c4ff,[0,0,0],[0.84,0.7,0.65])
part(0x142740,[0,0,0.43],[0.69,0.51,0.31])
for (const side of [-1,1]) {
  part(0xffa84b,[side*0.83,0,0],[0.16,0.27,0.23])
  part(0xadffdc,[side*0.245,0.07,0.737],[0.069,0.106,0.045])
}
part(0xffa84b,[0,0.8,0],[0.1,0.1,0.1])
const mouth = part(0xadffdc,[0,-0.18,0.728],[0.125,0.026,0.038])
const talking = character("Orbit",speak)
renderer.setAnimationLoop(time => {
  head.position.y = 0.05 * Math.sin(time / 430)
  head.rotation.y = 0.19 * Math.sin(time / 800)
  mouth.scale.y = talking() ? 0.035 + 0.065 * Math.abs(Math.sin(time / 80)) : 0.026
  renderer.render(scene,camera)
})
